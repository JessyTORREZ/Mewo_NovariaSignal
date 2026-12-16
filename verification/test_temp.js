import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("http://127.0.0.1:3000/");
  await page
    .getByRole("region", { name: "Signalez un problème dans" })
    .getByRole("link")
    .click();
  await page.getByRole("textbox", { name: "* Titre" }).click();
  await page.getByRole("textbox", { name: "* Titre" }).fill("Test_PlayW");
  await page.getByRole("textbox", { name: "* Titre" }).press("Tab");
  await page.getByLabel("Catégorie").selectOption("eclairage");
  await page.getByLabel("Lieu (quartier)").selectOption("Sud");
  await page
    .getByRole("textbox", { name: "* Description du problème" })
    .click();
  await page
    .getByRole("textbox", { name: "* Description du problème" })
    .fill("Test_PlayW_CodeGenaa");
  await page.getByRole("button", { name: "Envoyer" }).click();
  await page.getByRole("textbox", { name: "Code du signalement" }).dblclick();
  await page.getByRole("textbox", { name: "Code du signalement" }).click({
    clickCount: 3,
  });
  await page
    .getByRole("textbox", { name: "Code du signalement" })
    .press("ControlOrMeta+c");
  await page
    .getByText(
      "Signalement envoyé. Notez votre code : SIG-012 Suivre mon signalement Code du",
    )
    .click();
  await page.getByRole("textbox", { name: "Code du signalement" }).click();
  await page
    .getByRole("link", { name: "Mes signalements", exact: true })
    .click();
  await page.getByRole("link", { name: "Voir le détail de SIG-" }).click();
  await page.getByRole("link", { name: "Suivre un signalement" }).click();
  await page.getByRole("textbox", { name: "Code du signalement" }).click();
  await page
    .getByRole("textbox", { name: "Code du signalement" })
    .fill("SIG-012");
  await page.getByRole("button", { name: "Rechercher" }).click();
});
