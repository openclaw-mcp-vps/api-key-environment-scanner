import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Key Environment Scanner — Stop Leaking Production Keys',
  description: 'Monitor API key usage patterns and get instant alerts when production keys are used in development environments. Built for DevOps engineers and security teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a3d2b1ba-0363-4813-ae1e-e9eb9fb74ba3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
