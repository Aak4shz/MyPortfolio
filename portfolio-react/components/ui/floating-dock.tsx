"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion, type MotionValue, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

interface FloatingDockItem {
  title: string;
  icon: ReactNode;
  href: string;
}

const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400";

export function FloatingDock({ items }: { items: FloatingDockItem[] }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <nav aria-label="Portfolio links">
      <details
        className="group rounded-xl border border-white/15 md:hidden"
        onKeyDown={(event) => {
          const disclosure = event.currentTarget;
          if (event.key === "Escape" && disclosure.open) {
            disclosure.open = false;
            disclosure.querySelector("summary")?.focus();
          }
        }}
      >
        <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-4 font-mono text-sm marker:content-none [&::-webkit-details-marker]:hidden ${focusStyle}`}>
          Portfolio links
          <ChevronDown aria-hidden="true" className="size-4 text-green-400 group-open:rotate-180" />
        </summary>
        <ul className="space-y-1 border-t border-white/15 p-2">
          {items.map(({ title, href, icon }) => (
            <li key={href}>
              <Link href={href} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 font-mono text-sm hover:bg-white/10 ${focusStyle}`}>
                <span aria-hidden="true" className="size-5 text-green-400">{icon}</span>
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </details>

      <ul
        onMouseMove={(event) => {
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            mouseX.set(event.clientX);
          }
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="mx-auto hidden h-16 w-fit items-end gap-3 rounded-2xl border border-white/15 bg-black/60 px-4 pb-2 shadow-lg md:flex"
      >
        {items.map((item) => <DockLink key={item.href} item={item} mouseX={mouseX} />)}
      </ul>
    </nav>
  );
}

function DockLink({ item, mouseX }: { item: FloatingDockItem; mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLLIElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    return bounds ? x - bounds.left - bounds.width / 2 : Infinity;
  });
  const scale = useSpring(useTransform(distance, [-110, 0, 110], [1, 1.4, 1]), {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <li ref={ref}>
      <Link
        aria-label={item.title}
        href={item.href}
        className={`group relative flex size-11 items-center justify-center rounded-full text-zinc-300 hover:text-green-400 focus-visible:text-green-400 ${focusStyle}`}
      >
        <motion.span
          aria-hidden="true"
          style={{ scale }}
          className="flex size-full origin-bottom items-center justify-center rounded-full border border-white/15 bg-zinc-900 motion-reduce:transform-none!"
        >
          <span className="size-5">{item.icon}</span>
        </motion.span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-zinc-950 px-2 py-1 font-mono text-xs text-green-400 group-hover:block group-focus-visible:block"
        >
          {item.title}
        </span>
      </Link>
    </li>
  );
}
