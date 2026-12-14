import type { Metadata } from "next";
import { Outfit, Ovo, Changa_One } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/app/components/SmoothScroll";

// Configure Outfit font
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-outfit",
});

// Configure Ovo font
const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-ovo",
});

// Configure Changa One font
const changaOne = Changa_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-changa-one",
});

export const metadata: Metadata = {
  title: "Nurnoby Rahaman",
  description: "Full-stack developer portfolio",
};

/**
 * Runs during HTML parsing, before the page is painted, so a saved dark theme is
 * already applied on the very first frame (no light -> dark flash, no animation
 * restart from toggling a class after paint). Also migrates the old `mode` key.
 */
const themeInitScript = `(function(){try{var root=document.documentElement;var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=localStorage.getItem("mode")==="false"?"dark":"light";localStorage.setItem("theme",t);}var dark=t==="dark";root.classList.toggle("dark",dark);root.setAttribute("data-theme",dark?"dark":"light");root.style.colorScheme=dark?"dark":"light";}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${ovo.variable} ${changaOne.variable} light`}
      suppressHydrationWarning
    >
      <body className="antialiased leading-8 overflow-x-hidden">
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
