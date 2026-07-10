
import './style.css'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ai cv analizer',
  icons: {
    icon: '/favicon.ico'
  }

}

export default function RoorLayout({ children }: React.PropsWithChildren) {
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}