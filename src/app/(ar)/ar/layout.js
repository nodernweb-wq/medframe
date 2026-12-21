import "../../globals.css";
import { body, head } from "@/lib/fonts-ar";
import { buildMetadata, viewport as vp } from "@/lib/seo";

export const metadata = buildMetadata("ar");
export const viewport = vp;

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${body.variable} ${head.variable}`}>
      <body>{children}</body>
    </html>
  );
}
