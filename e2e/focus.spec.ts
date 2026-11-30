import { expect, test, type Page } from "@playwright/test";

/**
 * 키보드로 이동할 때 포커스된 요소가 고정 헤더·모바일 하단 CTA에 가려지지 않는다 (WCAG 2.4.11).
 * 앞으로(Tab)·뒤로(Shift+Tab) 끝까지 돌며, 고정 영역 밖 요소가 그 영역과 겹치면 실패.
 */
async function obscuredWhileTabbing(page: Page, key: "Tab" | "Shift+Tab") {
  const obscured: string[] = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press(key);
    // 포커스 스크롤이 끝난 뒤 위치를 잰다
    await page.waitForTimeout(100);
    const result = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return "END";
      const fixedBars = [...document.querySelectorAll<HTMLElement>("header, [data-fixed-bar]")];
      // 고정 영역 안 요소와 스스로 고정된 요소(본문 바로가기)는 가림 대상이 아니다
      if (fixedBars.some((bar) => bar.contains(el)) || getComputedStyle(el).position === "fixed") return null;
      const rect = el.getBoundingClientRect();
      const hit = fixedBars
        .map((bar) => bar.getBoundingClientRect())
        .some((bar) => bar.height > 0 && rect.top < bar.bottom && rect.bottom > bar.top);
      const label = (el.getAttribute("aria-label") ?? el.textContent ?? el.getAttribute("name") ?? "").trim();
      return hit ? label.slice(0, 30) : null;
    });
    if (result === "END") break;
    if (result) obscured.push(result);
  }
  return obscured;
}

test.describe("키보드 포커스 가림", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("첫 Tab에 본문 바로가기가 보이고, 누르면 헤더를 건너뛴다", async ({ page }) => {
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "본문으로 건너뛰기" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    // 헤더(로고·메뉴)가 아니라 본문 첫 링크로 이동
    await expect(page.locator("header :focus")).toHaveCount(0);
    await expect(page.locator("main :focus")).toHaveCount(1);
  });

  test("Tab으로 앞으로 이동할 때 가려지는 요소가 없다", async ({ page }) => {
    expect(await obscuredWhileTabbing(page, "Tab")).toEqual([]);
  });

  test("Shift+Tab으로 뒤로 이동할 때 가려지는 요소가 없다", async ({ page }) => {
    await page.locator("footer a").last().focus();
    expect(await obscuredWhileTabbing(page, "Shift+Tab")).toEqual([]);
  });
});
