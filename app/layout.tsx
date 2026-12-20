// The frame around every page: the header (menu) at the top, the page itself
// in the middle, and the footer at the bottom.

import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

// The title shown in the browser tab, and the description search engines show.
export const metadata: Metadata = {
  title: {
    default: "IFRS 18 Ready: practice site",
    template: "%s | IFRS 18 Ready",
  },
  description:
    "A practice site to help a finance team prepare for the move from IAS 1 to IFRS 18.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="container">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
