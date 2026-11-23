import localFont from "next/font/local";
import { Roboto } from "next/font/google";

export const dana = localFont({
  src: [
    {
      path: "../../../public/fonts/fa/DanaFaNum-UltraLight.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../../public/fonts/fa/DanaFaNum-Thin.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../public/fonts/fa/DanaFaNum-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/fa/DanaFaNum-Medium.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/fa/DanaFaNum-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../../public/fonts/fa/DanaFaNum-ExtraBold.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--dana",
});

export const roboto = Roboto({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--roboto",
  display: "swap",
});
