import { expect, test } from "@playwright/test";

test("E-03 : l'agent prend en charge un signalement", async ({ page }) => {
  await page.goto("/");

  const ligne = page.getByRole("listitem").filter({ hasText: "SIG-001" });
  const bouton = ligne.getByRole("button", { name: "Prendre en charge" });
  await expect(ligne).toContainText("Nouveau");

  const reponsePatch = page.waitForResponse(
    (reponse) =>
      reponse.request().method() === "PATCH" &&
      reponse.url().endsWith("/api/signalements/1"),
  );
  await bouton.click();
  expect((await reponsePatch).status()).toBe(200);

  await expect(ligne).toContainText("En cours");
  await expect(bouton).toHaveCount(0);

  await page.reload();
  await expect(ligne).toContainText("En cours");
});
