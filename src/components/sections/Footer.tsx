import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL, PLAY_STORE_URL } from "@/lib/links";

const LINK_CLASS =
  "rounded-control text-caption text-ink transition-colors duration-150 hover:text-leaf-text " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf";

const LINKS = [
  { label: "앱 살펴보기", href: PLAY_STORE_URL, external: true },
  { label: "문의하기", href: `mailto:${CONTACT_EMAIL}`, external: false },
] as const;

/** 마지막 행동 경로만 둔다: 서비스 정체성, 앱 링크, 문의처. */
export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <p className="text-h3 font-extrabold text-ink">천지문</p>
          <span aria-hidden className="h-5 w-0.5 bg-leaf/50" />
          <p className="text-caption text-muted">읽는 힘이 자라는 매일</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <ul className="flex items-center gap-3">
            {LINKS.map((link, index) => (
              <li key={link.label} className="flex items-center gap-3">
                {index > 0 && (
                  <span aria-hidden className="text-muted">
                    ·
                  </span>
                )}
                <a
                  href={link.href}
                  className={LINK_CLASS}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <span aria-hidden className="hidden h-4 w-px bg-border md:block" />
          <p className="text-caption text-muted">© 2026 천지문</p>
        </div>
      </Container>
    </footer>
  );
}
