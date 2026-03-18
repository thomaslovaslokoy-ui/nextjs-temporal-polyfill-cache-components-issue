import './globals.css'
import { Toaster } from 'sonner'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pinnacle Estates — Luxury Real Estate & Lifestyle',
  description:
    'Curating the world\'s finest properties and lifestyle experiences for discerning clients.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0f] text-[#f5f5f5]">
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: { background: '#1a1a2e', border: '1px solid rgba(245,245,245,0.1)', color: '#f5f5f5' },
          }}
        />
      </body>
    </html>
  )
}
