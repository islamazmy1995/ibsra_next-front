import './globals.css'
import Navpar from '@/components/Navpar/Navpar'
import Footer from '@/components/footer/Footer'
import { AuthProvider } from '@/app/context/authContext'
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navpar />
          <main className="min-h-screen">
            {children}
        </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}