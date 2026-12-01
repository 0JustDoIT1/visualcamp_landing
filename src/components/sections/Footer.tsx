import { Container } from "@/components/ui/Container";
import { CONTACT_EMAIL, PLAY_STORE_URL } from "@/lib/links";

const LINK_CLASS =
  "rounded-control text-caption text-surface/80 transition-colors duration-150 hover:text-surface hover:underline underline-offset-4 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface";

const LINKS = [
  { label: "앱 살펴보기", href: PLAY_STORE_URL, external: true },
  { label: "문의하기", href: `mailto:${CONTACT_EMAIL}`, external: false },
] as const;

/** 마지막 행동 경로만 둔다: 서비스 정체성, 앱 링크, 문의처. 위 CTA 띠와 같은 네이비로 한 블록을 이룬다. */
export function Footer() {
  return (
    <footer className="bg-navy">
      <Container className="flex flex-col gap-6 border-t border-surface/15 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <p className="text-h3 font-bold text-surface">천지문</p>
          <span aria-hidden className="h-5 w-0.5 bg-sprout" />
          <p className="text-caption text-surface/70">읽는 힘이 자라는 매일</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <ul className="flex items-center gap-3">
            {LINKS.map((link, index) => (
              <li key={link.label} className="flex items-center gap-3">
                {index > 0 && (
                  <span aria-hidden className="text-surface/50">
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
          <span aria-hidden className="hidden h-4 w-px bg-surface/20 md:block" />
          <p className="text-caption text-surface/70">© 2026 천지문</p>
        </div>
      </Container>
    </footer>
  );
}
