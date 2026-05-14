import type { Metadata } from 'next'
import { Lato, Cormorant_Garamond, Italianno } from 'next/font/google'
import './globals.css'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const italianno = Italianno({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-italianno',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Aux Portes d'Avèze — Maison d'hôtes · Cœur de l'Auvergne",
  description:
    "Maison d'hôtes de charme au cœur de l'Auvergne. 3 chambres romantiques à partir de 70€/nuit, petit-déjeuner maison inclus, accueil chaleureux de Xavier & Florence à Avèze (63).",
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: "Aux Portes d'Avèze",
    title: "Aux Portes d'Avèze — Maison d'hôtes de charme · Auvergne",
    description:
      "3 chambres romantiques au cœur de l'Auvergne, petit-déjeuner maison inclus, à partir de 70€/nuit.",
    images: [
      {
        url: 'https://static.wixstatic.com/media/2e1af5_c839aff158f647aba987e73f2011d542~mv2.jpg/v1/fill/w_1200,h_630,al_c,q_85,enc_avif,quality_auto/IMG_4948.jpg',
        width: 1200,
        height: 630,
        alt: "Chambre de la maison d'hôtes Aux Portes d'Avèze",
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${lato.variable} ${cormorant.variable} ${italianno.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
