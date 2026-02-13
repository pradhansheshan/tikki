import './globals.css'
import { Inter } from 'next/font/google'

export const metadata = {
    title : "Welcome to Practice App",
    description: 'Next.js App',
}

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter', // optional but recommended
})


const MainLayout = ({children}) => {
  return (
    <html>
        <body className={inter.className}>
            <main>
                {children}
            </main>
        </body>
    </html>
  )
}

export default MainLayout