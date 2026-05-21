import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Medical Appointment Cost Tracker',
  description: 'Track and predict healthcare costs per provider. Log appointment costs, insurance coverage, and predict out-of-pocket expenses.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="432beae5-7ad3-414d-a459-84dbd49e9460"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
