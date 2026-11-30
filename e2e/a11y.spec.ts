import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** WCAG 2.1 A·AA 중 자동으로 판별할 수 있는 규칙 (Playwright 문서 권장 태그) */
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  // 실패 시 어떤 규칙이 어디서 깨졌는지 바로 보이게 요약
  const summary = violations.map((v) => ({ rule: v.id, impact: v.impact, targets: v.nodes.map((n) => n.target.join(" ")) }));
  expect(summary).toEqual([]);
}

test.describe("홈 접근성", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("첫 화면 상태에 WCAG A·AA 자동 검출 위반이 없다", async ({ page }) => {
    await expectNoViolations(page);
  });

  test("FAQ를 다른 항목으로 열어도 위반이 없다", async ({ page }) => {
    const summary = page.locator("#faq summary").nth(1);
    await summary.click();
    await expect(page.locator("#faq details").nth(1)).toHaveAttribute("open", "");
    await expectNoViolations(page);
  });

  test("모바일 메뉴를 연 상태에도 위반이 없다", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile-375", "햄버거 메뉴는 768px 미만에만 있다");
    await page.getByRole("button", { name: "메뉴 열기" }).click();
    await expect(page.getByRole("button", { name: "메뉴 닫기" })).toHaveAttribute("aria-expanded", "true");
    await expectNoViolations(page);
  });
});
