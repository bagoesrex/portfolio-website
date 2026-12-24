"use client";

import { MORE_ITEMS, NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const panelItems = [...NAV_ITEMS, ...MORE_ITEMS];
const itemStyle =
  "focus-visible:ring-foreground/70 rounded-lg text-[15px] font-medium tracking-tight transition-colors focus-visible:ring-2 focus-visible:outline-none motion-reduce:transition-none";
const activeStyle =
  "bg-foreground/10 text-foreground shadow-2xs aria-[current=page]:font-semibold dark:bg-white/15";
const idleStyle =
  "text-foreground/85 hover:bg-foreground/5 hover:text-foreground dark:hover:bg-white/5";

export default function Header() {
  const pathname = usePathname();

  return (
    <header
      id="site-header"
      className="border-border/40 bg-background/70 fixed inset-x-0 top-0 z-50 flex justify-center border-b px-4 py-3 backdrop-blur-md md:py-3.5"
    >
      <nav
        aria-label="Main Navigation"
        className={cn(
          "border-border/80 bg-background/80 flex items-center rounded-xl border p-1 shadow-xs backdrop-blur-sm",
          "dark:bg-background/70 dark:border-white/15 dark:shadow-[0_2px_10px_rgba(0,0,0,0.3)]",
        )}
      >
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    itemStyle,
                    "block px-4 py-2",
                    isActive ? activeStyle : idleStyle,
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <span
          aria-hidden="true"
          className="bg-border mx-1.5 hidden h-5 w-px md:block"
        />
        <NavigationPanel key={pathname} pathname={pathname} />
      </nav>
    </header>
  );
}

function NavigationPanel({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLUListElement>(null);
  const moreActive = MORE_ITEMS.some(({ href }) =>
    isNavItemActive(pathname, href),
  );
  const timing = open ? "duration-180 ease-out" : "duration-120 ease-in";

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    function dismissOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !trigger.current?.contains(event.target) &&
        !panel.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    function restoreFocus() {
      setOpen(false);
      trigger.current?.focus({ preventScroll: true });
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") restoreFocus();
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", restoreFocus);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", restoreFocus);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="navigation-panel"
        onClick={() => {
          if (!open) panel.current?.scrollTo(0, 0);
          setOpen((value) => !value);
        }}
        className={cn(
          itemStyle,
          "flex min-h-11 cursor-pointer items-center gap-2 px-4 py-2 md:min-h-0 md:px-3",
          open || moreActive ? activeStyle : "hover:bg-foreground/5",
        )}
      >
        <span className="md:hidden">Menu</span>
        <span className="hidden md:inline">More</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 transition-transform motion-reduce:transition-none",
            timing,
            open && "rotate-180",
          )}
        />
      </button>
      <ul
        ref={panel}
        id="navigation-panel"
        inert={!open}
        className={cn(
          "bg-background border-border absolute top-full left-1/2 mt-2.5 max-h-[calc(100dvh-6rem)] w-[min(20rem,100vw-2rem)] -translate-x-1/2 overflow-y-auto overscroll-contain rounded-xl border p-1.5 shadow-lg md:right-0 md:left-auto md:translate-x-0",
          "transition-[opacity,translate] motion-reduce:transition-none",
          timing,
          !open && "pointer-events-none -translate-y-1 opacity-0",
        )}
      >
        {panelItems.map(({ href, label, description, icon: Icon }, index) => {
          const active = isNavItemActive(pathname, href);
          return (
            <li
              key={href}
              className={index < NAV_ITEMS.length ? "md:hidden" : undefined}
            >
              <Link
                href={href}
                prefetch={false}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  itemStyle,
                  "flex items-center gap-3.5 px-3 py-2.5",
                  active ? activeStyle : "hover:bg-foreground/5",
                )}
              >
                <Icon
                  aria-hidden="true"
                  className="size-5 shrink-0"
                  strokeWidth={1.75}
                />
                <span>
                  {label}
                  <span className="text-foreground/85 block text-[13px] font-normal tracking-normal">
                    {description}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function normalizePathname(pathname?: string | null): string {
  let path = pathname;
  if (!path && typeof window !== "undefined") {
    path = window.location.pathname;
  }
  const clean = path || "/";
  return clean.length > 1 && clean.endsWith("/") ? clean.slice(0, -1) : clean;
}

function isNavItemActive(
  pathname: string | null | undefined,
  href: string,
): boolean {
  const current = normalizePathname(pathname);
  const target = normalizePathname(href);

  if (target === "/") {
    return current === "/";
  }

  return current === target || current.startsWith(`${target}/`);
}
