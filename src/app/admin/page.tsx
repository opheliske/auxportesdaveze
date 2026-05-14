import type { Metadata } from 'next'
import AdminApp from '@/components/admin/AdminApp'

export const metadata: Metadata = {
  title: "Espace gestion — Aux Portes d'Avèze",
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  return <AdminApp />
}
