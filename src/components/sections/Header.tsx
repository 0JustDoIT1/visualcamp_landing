"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Sprout } from "@/components/ui/Sprout";

const NAV_LINKS = [
  { href: "#how", label: "이용 방법" },
  { href: "#event", label: "수능 이벤트" },
  { href: "#faq", label: "자주 묻는 질문" },
] as const;

const MENU_ID = "mobile-menu";

const NAV_LINK_CLASS =
  "rounded-control text-body font-medium text-ink transition-colors duration-150 hover:text-accent-text " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

/** 데스크톱 메뉴: 구분점 없이 알약 영역으로 눌리는 탭임을 보여 준다 */
const DESKTOP_NAV_LINK_CLASS =
  "inline-flex rounded-chip px-4 py-2 text-body font-semibold text-ink transition-colors duration-150 " +
  "hover:bg-accent-soft hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * 고정 헤더. 데스크톱은 메뉴 + 신청 CTA, 모바일은 햄버거 메뉴(신청은 하단 고정 CTA가 맡는다).
 * 모바일 메뉴는 링크를 누르거나 Esc를 누르면 닫히고, Esc로 닫으면 포커스를 메뉴 버튼으로 돌려준다.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a
          href="#hero"
          onClick={closeMenu}
          className="inline-flex items-center gap-2 rounded-control text-h3 font-bold text-ink transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <Sprout className="size-7" />
          천지문
        </a>

        {/* 데스크톱 메뉴 */}
        <nav aria-label="주요 메뉴" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={DESKTOP_NAV_LINK_CLASS}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <Button href="#apply" size="sm">
            수능 비문학 다시 읽기 신청
          </Button>
        </div>

        {/* 모바일 메뉴 버튼 */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls={MENU_ID}
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setMenuOpen((open) => !open)}
          className="relative -mr-2 inline-flex size-11 cursor-pointer items-center justify-center rounded-control transition-colors duration-150 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-accent md:hidden"
        >
          <span aria-hidden className="flex w-6 flex-col gap-1.5">
            <span
              className={`h-0.5 rounded-full bg-ink transition-transform duration-200 motion-reduce:transition-none ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`h-0.5 rounded-full bg-ink transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 rounded-full bg-ink transition-transform duration-200 motion-reduce:transition-none ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </Container>

      {/* 모바일 메뉴 패널 */}
      <nav
        id={MENU_ID}
        aria-label="주요 메뉴"
        hidden={!menuOpen}
        className="border-t border-border bg-surface md:hidden"
      >
        <Container>
          <ul className="flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu} className={`block py-3 ${NAV_LINK_CLASS}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
