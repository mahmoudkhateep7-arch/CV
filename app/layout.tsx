

import { Metadata } from 'next'
import './style.css'

export const metadata: Metadata = {
  title: 'Mahmoud Khateep CV',

}

export default function RoorLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang={'en'}>
      <body>{children}</body>
    </html>
  )
}