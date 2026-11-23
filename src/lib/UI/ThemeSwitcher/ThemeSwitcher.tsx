"use client";
import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { IconMonth, IconSun } from "@/app/_components/core/icons/icons";

const ThemeSwitcher = () => {
  const { resolvedTheme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
  }, []);

  // Avoid rendering until after mounting to prevent hydration mismatch
  if (!mounted) {
    return <div className="size-5" />; // Or a loading placeholder if preferred
  }

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <CustomButton
      className="md:flex "
      onClick={toggleTheme}
      type="primary"
      shape="circle"
      icon={
        isDark ? (
          // <IconLightIcon className="size-12" viewBox="0 0 25 25" />
          // <IconSun className="size-12" viewBox="0 0 25 25" />
          <IconSun className="size-5 stroke-1 fill-white mt-1 ml-1" />
        ) : (
          <IconMonth className="size-5 stroke-1 fill-white mt-1 ml-1" />
          // <IconDarkIcon className="size-12" viewBox="0 0 25 25" />
          // <IconMoon className="size-12" viewBox="0 0 25 25" />
          // <MdOutlineNightlight className="size-6" />
        )
      }
    />
  );
};

export default ThemeSwitcher;
