import type { Metadata } from 'next';


export const metadata: Metadata = {
 title: 'Pricing Page',
 description: 'Precios de la empresa',
 keywords: ['About Page', 'Daniel Gamboa']
};

export default function PricingPage() {
    return (
        <main className="flex flex-col items-center p-24">
            <span className="text-7xl">Pricing Page</span>
        </main>
    )
}