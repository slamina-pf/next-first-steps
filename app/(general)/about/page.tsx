import type { Metadata } from 'next';


export const metadata: Metadata = {
 title: 'About Page',
 description: 'Informacion de la empresa',
 keywords: ['About Page', 'Daniel Gamboa']
};

export default function AboutPage() {
    return (
        <main className="flex flex-col items-center p-24">
            <span className="text-7xl">About Page</span>
        </main>
    )
}