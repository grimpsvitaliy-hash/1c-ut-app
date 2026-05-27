/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Без output: "export" — Vercel сам справится со статическим экспортом, где это нужно.
  // Если захочешь экспортнуть в /out — раскомментируй строки ниже,
  // тогда приложение можно класть на любой статический хостинг (Netlify Drop, GitHub Pages, флешка).
  // output: "export",
  // trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
