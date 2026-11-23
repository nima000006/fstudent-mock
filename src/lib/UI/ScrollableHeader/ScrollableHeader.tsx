"use client";
import { FC } from "react";
import useScrollPosition from "@/hooks/useScrollPosition/useScrollPosition";

const ScrollableHeader: FC<{ children: React.ReactNode }> = ({ children }) => {
  const isScrolled = useScrollPosition();

  return (
    <header
      className={`sticky h-[67px] top-0 z-30 ${isScrolled ? "dark:bg-base-300 dark:backdrop-blur-sm dark:bg-base-300/10 backdrop-blur-sm bg-white/65 shadow-md " : " transparent"}`}
    >
      {children}
    </header>
  );
};

export default ScrollableHeader;
