import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import ThemeToggle from "./components/theme-toggle";

export const metadata: Metadata = {
  title: "Jishnu Vallabhaneni | Senior Software Engineer",
  description:
    "Portfolio of Jishnu Vallabhaneni, a senior software engineer specializing in scalable backend platforms, cloud-native systems, and AI-enabled microservices.",
};

const themeInitializationScript = `
  (() => {
    let storedTheme = null;

    try {
      storedTheme = window.localStorage.getItem("theme");
    } catch {}

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme =
      storedTheme === "dark" || (storedTheme !== "light" && prefersDark)
        ? "dark"
        : "light";

    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.add("js");
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="theme-initialization" strategy="beforeInteractive">
          {themeInitializationScript}
        </Script>
        {children}
        <ThemeToggle />
      </body>
    </html>
  );
}
