"use client";
import React from "react";
import { motion, type Transition } from "framer-motion";
import Link from "next/link";

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export const MenuItem = ({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
}) => {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative">
      <motion.p
        transition={{ duration: 0.3 }}
        className="cursor-pointer text-[#888] hover:text-white transition-colors text-sm"
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        {item}
      </motion.p>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition}
        >
          {active === item && (
            <div className="absolute top-[calc(100%+1rem)] left-1/2 -translate-x-1/2 pt-2 z-50">
              <motion.div
                transition={transition}
                layoutId="active"
                className="bg-[#111] backdrop-blur-xl rounded-xl overflow-hidden border border-white/8 shadow-2xl shadow-black/50"
              >
                <motion.div layout className="w-max h-full p-3">
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export const Menu = ({
  setActive,
  children,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className="relative flex items-center justify-between gap-6 rounded-full border border-white/8 bg-[#111]/80 backdrop-blur-xl px-6 py-3 shadow-xl shadow-black/40"
    >
      {children}
    </nav>
  );
};

export const HoveredLink = ({
  children,
  href,
  ...rest
}: React.ComponentProps<"a"> & { href: string }) => {
  return (
    <Link
      href={href}
      {...rest}
      className="block px-3 py-2 text-[13px] text-[#888] hover:text-white hover:bg-white/5 rounded-lg transition-all"
      style={{ fontFamily: "var(--font-inter), sans-serif" }}
    >
      {children}
    </Link>
  );
};
