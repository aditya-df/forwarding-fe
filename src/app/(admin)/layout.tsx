import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getServerSession } from "next-auth/next"
import { redirect } from 'next/navigation'
import Navbar from '@/components/nav/navbar'
import { cn } from "@/lib/utils";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Forwarding",
    description: "Forwarding operation website",
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await getServerSession()

    if (!session) {
        redirect('/')
    }
    return (
        <main className={cn(inter.className, 'min-h-screen overflow-x-hidden flex flex-col')}>
            <Navbar />
            {children}
        </main>
    );
}
