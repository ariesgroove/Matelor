import { expect, test } from "@playwright/test";

test("shows at most two products with captions and accessible images", async ({
  page,
}) => {
  await page.goto("/");

  const cards = page.locator(".product-card");
  await expect(cards).toHaveCount(2);
  await expect(cards.nth(0).getByRole("heading", { name: "Essence Aube" })).toBeVisible();
  await expect(cards.nth(0).getByRole("img", { name: /Essence Aube/ })).toBeVisible();
  await expect(cards.nth(1).getByRole("heading", { name: "Velours Nocturne" })).toBeVisible();
});

test("allows horizontal scrolling through products on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const productGrid = page.locator(".product-grid");
  const dimensions = await productGrid.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
  }));

  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
});

test("zooms the product image on hover and adds it to the bag", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const visual = page.locator(".product-card__visual").first();
  await visual.hover();
  await expect
    .poll(() =>
      visual.locator("img").evaluate((image) => getComputedStyle(image).transform),
    )
    .not.toBe("none");

  await page.getByRole("button", { name: /Ajouter Essence Aube au panier/ }).click();
  const bag = page.getByRole("complementary", { name: "Votre panier" });
  await expect(bag).toBeVisible();
  await expect(bag.locator(".bag-drawer__total strong")).toHaveText("89 €");
});
