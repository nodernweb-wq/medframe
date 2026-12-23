const dev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'", "object-src 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
export default {
  output: "export",
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: { unoptimized: true, qualities:, formats: ["image/avif", "image/webp"], deviceSizes:, minimumCacheTTL: 31536000 },
  ...(dev
    ? {
        async headers() {
          const sec = [
            { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
            { key: "X-Frame-Options", value: "DENY" },
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ];
          return [
            { source: "/:path*", headers: sec },
            { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
          ];
        },
      }
    : {}),
};
