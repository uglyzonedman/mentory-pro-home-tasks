import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Suspense } from "react";
import { NavLink } from "@/src/components/NavLink";

export const metadata: Metadata = {
  title: {
    template: "%s | Курсы",
    default: "Курсы",
  },
  description: "Учебный каталог курсов: поиск, категории и свободные места",
};

// На /catalog/[id] путь неизвестен при пререндере, и usePathname в NavLink
// приостанавливается: до этого момента показываем ссылки без подсветки.
const NavFallback = () => {
  return (
    <>
      <Link href="/" className="nav__link">
        Главная
      </Link>
      <Link href="/catalog" className="nav__link">
        Каталог
      </Link>
    </>
  );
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
              <Suspense fallback={<NavFallback />}>
                <NavLink href="/">Главная</NavLink>
                <NavLink href="/catalog">Каталог</NavLink>
              </Suspense>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
