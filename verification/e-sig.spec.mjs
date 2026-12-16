// Parcours critique de bout en bout : un même signalement traverse les trois interfaces.
// Landing native → dépôt citoyen Symfony/Twig → traitement agent React → retour du statut côté citoyen.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Serveurs de test lancés par playwright.config.js
const LANDING = "http://127.0.0.1:8180/";
const CITOYEN = "http://127.0.0.1:8100";

test("E-SIG : du dépôt citoyen au statut mis à jour par l’agent", async ({
  page,
  context,
}) => {
  // La landing de test doit ouvrir le Symfony de test, et non celui du port 8000
  await page.route("**/config.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `const APP_CITOYEN_URL = "${CITOYEN}";`,
    }),
  );
  // Premier statut affiché : celui de la carte (les suivants sont dans l'historique)
  const statutCitoyen = page.locator(".resultat .statut").first();
  let code;

  await test.step("1. Landing : lien d'évitement puis « Signaler un problème »", async () => {
    await page.goto(LANDING);
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Aller au contenu" }),
    ).toBeFocused();
    await page
      .getByRole("link", { name: "Signaler un problème" })
      .first()
      .click();
    await expect(page).toHaveURL(`${CITOYEN}/signalements/nouveau`);
  });

  await test.step("2. Envoi vide : 422 et erreurs reliées aux champs", async () => {
    const reponse = page.waitForResponse(
      (r) => r.request().method() === "POST",
    );
    await page.getByRole("button", { name: "Envoyer" }).click();
    expect((await reponse).status()).toBe(422);

    await expect(
      page.getByRole("heading", { name: "Le formulaire contient des erreurs" }),
    ).toBeVisible();
    await expect(page.getByLabel("Titre")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    // Une erreur sous chaque champ : titre, catégorie, lieu, description
    await expect(page.locator(".champ .champ__erreur")).toHaveCount(4);

    // Accessibilité, sans la barre de débogage de Symfony (absente en production)
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .exclude(".sf-toolbar")
      .analyze();
    expect(audit.violations).toEqual([]);
  });

  await test.step("3. Envoi valide : redirection vers le suivi", async () => {
    await page.getByLabel("Titre").fill("Plaque d’égout bruyante rue Haute");
    await page.getByLabel("Catégorie").selectOption("voirie");
    await page.getByLabel("Lieu (quartier)").selectOption("Nord");
    await page
      .getByLabel("Description du problème")
      .fill("La plaque claque à chaque passage de voiture, surtout la nuit.");
    const reponse = page.waitForResponse(
      (r) => r.request().method() === "POST",
    );
    await page.getByRole("button", { name: "Envoyer" }).click();
    expect((await reponse).status()).toBe(303);

    await expect(page).toHaveURL(/\/signalements\/suivi\?code=SIG-\d+$/);
    // Le code est donné par l'API : on le lit au lieu de l'écrire en dur
    code = new URL(page.url()).searchParams.get("code");
    await expect(statutCitoyen).toContainText("Déposé");
  });

  const agent = await context.newPage();
  const carte = agent.getByRole("listitem").filter({ hasText: code });

  await test.step("4. Dashboard : l'agent retrouve le signalement et le prend en charge", async () => {
    await agent.goto("/"); // baseURL : le dashboard de test
    await agent.getByLabel("Recherche").fill(code);
    await expect(agent.getByRole("listitem")).toHaveCount(1);
    const reponse = agent.waitForResponse(
      (r) => r.request().method() === "PATCH",
    );
    await carte.getByRole("button", { name: "Prendre en charge" }).click();
    expect((await reponse).status()).toBe(200);
    await expect(carte).toContainText("En cours");
  });

  await test.step("5. Le citoyen recharge et voit « En cours »", async () => {
    await page.bringToFront();
    await page.reload();
    await expect(statutCitoyen).toContainText("En cours");
  });

  await test.step("6. L'agent résout, le citoyen voit « Résolu »", async () => {
    await carte.getByRole("button", { name: "Marquer comme résolu" }).click();
    await expect(carte).toContainText("Résolu");
    await page.reload();
    await expect(statutCitoyen).toContainText("Résolu");
  });
});
