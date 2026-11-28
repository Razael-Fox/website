"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Link2 } from "reicon-react";

interface NavItem {
  href: string;
  label: string;
  icon: typeof Home;
  /** Cocokkan path persis (untuk home). */
  exact?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: Home, exact: true },
  { href: "/social", label: "Social", icon: Link2 },
];

/** Navigation bar bottom floating ala Instagram iPhone. */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="glass bottom-nav" aria-label="Navigasi utama">
      <ul className="bottom-nav__list">
        {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
          const active = exact
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={href}>
              <Link
                href={href}
                className={`bottom-nav__item${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <span className="bottom-nav__icon">
                  <Icon
                    size={24}
                    weight={active ? "Filled" : "Outline"}
                    aria-hidden="true"
                  />
                </span>
                <span className="bottom-nav__label">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
