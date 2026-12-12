import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WAHB-57 | منصة وهب',
  description: 'منصة WAHB-57 الرقمية — موقع موحد، خدمات ذكية، وإدارة مركزية.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>
}
