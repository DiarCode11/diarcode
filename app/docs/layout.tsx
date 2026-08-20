import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import type { ReactNode } from 'react'

export default async function DocsLayout({ children }: { children: ReactNode }) {
  const navbar = (
    <Navbar
      logo={<b style={{ fontSize: '1.1rem' }}>Diarcode Docs</b>}
      logoLink="/"
      projectLink="https://github.com/username/repo"
    />
  )

  const footer = (
    <Footer>
      <span>
        MIT {new Date().getFullYear()} © Diarcode. Built with{' '}
        <a href="https://nextra.site" target="_blank" rel="noreferrer">
          Nextra
        </a>
        .
      </span>
    </Footer>
  )

  return (
    <Layout
        // banner={
        //   <Banner storageKey="welcome-banner">
        //     🎉 Selamat datang di Diarcode Docs
        //   </Banner>
        // }
        navbar={navbar}
        pageMap={await getPageMap('/docs')}
        footer={footer}
        search={<Search placeholder="Cari dokumentasi..." />}
        docsRepositoryBase="https://github.com/username/repo/tree/main"
        editLink="Edit halaman ini di GitHub"
        feedback={{ content: 'Ada pertanyaan? Beri masukan →' }}
        sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
        toc={{ backToTop: 'Kembali ke atas' }}
    >
      {children}
    </Layout>
  )
}