import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FormGuard – Auto-backup browser form data before submission',
  description: 'Never lose form data again. FormGuard automatically backs up everything you type before you hit submit.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d85b8bd6-3f72-4a04-8460-1aff6d5c73b6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
