import { defineConfig } from "@playwright/test";

/**
 * 접근성 자동 검사(axe) 설정. 프로덕션 빌드를 띄워 검사한다 (Next 문서 권장: 실제 배포와 같은 코드로).
 * 먼저 `npm run build`가 끝나 있어야 한다. 개발 서버(3000)와 겹치지 않게 3100 포트를 쓴다.
 */
const PORT = 3100;

export default defineConfig({
  testDir: "./e2e",
  workers: process.env.CI ? 1 : undefined,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    // 시선 재생이 끝난 완성 상태로 검사 (움직이는 중간 상태는 결과가 흔들린다)
    reducedMotion: "reduce",
  },
  projects: [
    { name: "mobile-375", use: { browserName: "chromium", viewport: { width: 375, height: 812 } } },
    { name: "desktop-1280", use: { browserName: "chromium", viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
