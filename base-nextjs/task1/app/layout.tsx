import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { NavLink } from "@/src/components/NavLink";

export const metadata: Metadata = {
  title: "Курсы",
  description: "Каталог курсов на Next.js App Router",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body>
        <div className="shell">
          <header className="header">
            <Link href="/" className="header__brand">
              Курсы
            </Link>
            <nav className="nav">
              <NavLink href="/">Главная</NavLink>
              <NavLink href="/catalog">Каталог</NavLink>
              <NavLink href="/about">О проекте</NavLink>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
