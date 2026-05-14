import type { NextConfig } from 'next'
import { execSync } from 'child_process'

function getCommitSha(): string {
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['pipe', 'pipe', 'pipe'] })
      .toString().trim()
  } catch {
    return 'dev'
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'static.wixstatic.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  env: {
    NEXT_PUBLIC_COMMIT_SHA: getCommitSha(),
  },
}

export default nextConfig
