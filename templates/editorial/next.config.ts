import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  async redirects() {
    return [
      {
        source: "/services/invisalign",
        destination: "/services/invisalign-clear-aligners",
        permanent: true,
      },
      {
        source: "/services/cleanings",
        destination: "/services/dental-exams-and-cleanings",
        permanent: true,
      },
      {
        source: "/appointment",
        destination: "/book-appointment",
        permanent: true,
      },
      {
        source: "/testimonials",
        destination: "/reviews",
        permanent: true,
      },
      {
        source: "/insurance",
        destination: "/insurance-financing",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
};

const basePath = process.env.DENTAL_EXPORT_BASE_PATH;

export default basePath
  ? {
      output: "export",
      basePath,
      env: { NEXT_PUBLIC_BASE_PATH: basePath },
      trailingSlash: true,
      images: {
        loader: "custom",
        loaderFile: "./azure-image-loader.js",
        deviceSizes: [320, 480, 640, 768, 896, 1200, 1376],
        imageSizes: [],
      },
    } satisfies NextConfig
  : nextConfig;

