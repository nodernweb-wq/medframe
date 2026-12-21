import "../globals.css";
import { body, head } from "@/lib/fonts-en";
import { buildMetadata, viewport as vp } from "@/lib/seo";

export const metadata = buildMetadata("en");
export const viewport = vp;

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={`${body.variable} ${head.variable}`}>
      <body>{children}</body>
    </html>
  );
}
