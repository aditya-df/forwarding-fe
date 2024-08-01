import type { Metadata } from "next";
import { Inter } from "next/font/google";

import Navbar from '@/components/nav/navbar'
import { cn } from "@/lib/utils";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Forwarding",
    description: "Forwarding operation website",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={cn(inter.className, 'min-h-screen overflow-x-hidden flex flex-col')}>
                <Navbar />
                {children}
            </body>
        </html>
    );
}
