import localFont from "next/font/local";
export const body = localFont({ src: "../fonts/sans.woff2", weight: "100 900", variable: "--f-body", display: "swap", adjustFontFallback: false });
export const head = localFont({ src: "../fonts/serif.woff2", weight: "200 900", variable: "--f-head", display: "swap", adjustFontFallback: false });
