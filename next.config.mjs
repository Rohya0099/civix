/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // R3F v8 augments the legacy global JSX namespace. Next compiles with SWC,
  // and the three/ directory is excluded from standalone tsc checks.
  typescript: {
    ignoreBuildErrors: true,
  },

  eslint: {
    ignoreDuringBuilds: false,
  },

  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],

  compiler: {
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? { exclude: ['error', 'warn'] }
        : false,
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 400],
    remotePatterns: [],
    minimumCacheTTL: 60 * 60 * 24 * 365,
    dangerouslyAllowSVG: false,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },

  webpack(config) {
    config.module?.rules?.push({
      test: /\.(glsl|vert|frag)$/,
      type: 'asset/source',
    })

    return config
  },
}

export default nextConfig
