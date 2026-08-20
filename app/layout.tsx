// app/layout.tsx
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import Link from 'next/link'
import { Manrope } from 'next/font/google'

const manrope = Manrope({
  subsets: ['latin'],
})

export const metadata = {
  title: {
    default: 'Diarcode',
    template: '%s | My Docs',
  },
  description: 'Dokumentasi belajar framework',
}

export default async function RootLayout({ children } : {children : any}) {
  const navbar = (
    <Navbar
      logo={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <b style={{ fontSize: '1.1rem' }}> My Docs</b>
        </div>
      }
      logoLink="/"
      projectLink="https://github.com/username/repo"
    >
    </Navbar>
  )

  return (
    <html lang="id" dir="ltr" suppressHydrationWarning>
      <Head />
      <body className={manrope.className}>
          {children}
      </body>
    </html>
  )
}