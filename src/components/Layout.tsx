// Steg 6 · Layout = sidans ram.
// UPPGIFT: Returnera ett fragment med <Header />, <main id="start"> som innehåller children, och <Footer />.
import type { ReactNode } from 'react'
import Header from './Header.tsx'
import Footer from './Footer.tsx'

type LayoutProps = {
    children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
    // void children
    //grupperar <> till ett gemensamt element
    // { children} Placerar allt innehåll som skickats in till Layout funktionen
    return (
        <>
            <Header />
            <main id="start">{children} </main>

            <Footer />
        </>
    )
}
