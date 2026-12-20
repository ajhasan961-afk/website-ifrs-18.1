"use client";
// "use client" means this part runs in the browser, so it can see which page is open
// and highlight that page in the menu.

import Link from "next/link";
import { usePathname } from "next/navigation";

// The menu. To rename a page in the menu, change its label here.
const PAGES = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function SiteHeader() {
  const currentPath = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="site-name">
          IFRS 18 Ready
        </Link>
        <nav className="site-nav" aria-label="Main menu">
          <ul>
            {PAGES.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  // Marks the page you are on, for styling and for screen readers.
                  aria-current={currentPath === page.href ? "page" : undefined}
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
