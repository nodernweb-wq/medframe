import localFont from "next/font/local";
export const body = localFont({ src: [{ path: "../fonts/ar-400.woff2", weight: "400" }, { path: "../fonts/ar-600.woff2", weight: "600" }], variable: "--f-body", display: "swap", adjustFontFallback: false });
export const head = localFont({ src: "../fonts/ar-serif.woff2", weight: "400 700", variable: "--f-head", display: "swap", adjustFontFallback: false });
