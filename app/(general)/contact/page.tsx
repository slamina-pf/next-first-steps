import type { Metadata } from 'next';


export const metadata: Metadata = {
 title: 'Contact Page',
 description: 'Informacion de la empresa',
 keywords: ['About Page', 'Daniel Gamboa']
};

export default function ContactPage() {
    return (
        <main className="flex flex-col items-center p-24">
            <span className="text-7xl">Contact Page</span>
        </main>
    )
}