"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  FlaskConical,
  Home,
  Menu,
  Newspaper,
  X,
} from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/journalism", label: "Journalism" },
  { href: "/personal-brief", label: "Personal Brief" },
  { href: "/about", label: "About" },
] as const;

const primaryLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/work", label: "Work", icon: BriefcaseBusiness },
  { href: "/research", label: "Research", icon: FlaskConical },
  { href: "/journalism", label: "Journalism", icon: Newspaper },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  const menuActive =
    isActive(pathname, "/personal-brief") || isActive(pathname, "/about");

  return (
    <>
      <nav aria-label="Primary" className="top-navigation">
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={active ? "glass-navlink glass-navlink-active" : "glass-navlink"}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <nav aria-label="Mobile primary" className="mobile-bottom-navigation">
        {primaryLinks.map((link) => {
          const active = isActive(pathname, link.href);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`mobile-bottom-link${active ? " is-active" : ""}`}
            >
              <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
              <span>{link.label}</span>
            </Link>
          );
        })}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className={`mobile-bottom-link${menuActive ? " is-active" : ""}`}
        >
          <Menu aria-hidden="true" size={22} strokeWidth={1.8} />
          <span>Menu</span>
        </button>
      </nav>

      {open && (
        <div
          className="mobile-menu-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeMenu();
          }}
        >
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="mobile-menu-drawer"
          >
            <div className="mobile-menu-heading">
              <span>Navigate</span>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={closeMenu}
                className="mobile-menu-close"
              >
                <X aria-hidden="true" size={22} />
              </button>
            </div>
            <nav aria-label="Expanded primary" className="mobile-menu-links">
              {links.map((link, index) => {
                const active = isActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={active ? "is-active" : undefined}
                  >
                    <span className="mobile-menu-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
