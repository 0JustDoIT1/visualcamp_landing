import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL, PLAY_STORE_URL } from "@/lib/links";

const LINK_CLASS =
  "rounded-control text-caption text-muted transition-colors duration-150 hover:text-leaf-text " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf";

/** 마지막 행동 경로만 둔다: 서비스 정체성, 앱 링크, 문의처. */
export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-h3 font-bold text-ink">천지문</p>
          <p className="mt-1 text-caption text-muted">시선추적 기반 국어 비문학 학습 앱</p>
          <p className="mt-4 text-caption text-muted">© 2026 천지문</p>
        </div>

        <ul className="flex flex-col gap-2 md:items-end">
          <li>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              앱 살펴보기
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
              문의 {CONTACT_EMAIL}
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
