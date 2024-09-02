import * as React from "react"

import Link from "next/link";
import { Button } from "@/components/ui/button";

interface LandingLayoutProps {
    children: React.ReactNode
}

export default function LandingLayout({
    children,
}: LandingLayoutProps): JSX.Element {
    return (
        <div className="flex flex-col overflow-hidden h-screen">
            <header className="sticky top-0 z-50 w-full bg-background shadow-sm">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                    <Link href="/" className="flex items-center gap-2" prefetch={false}>
                        <MountainIcon className="h-6 w-6" />
                        <span className="text-lg font-semibold">Zenith</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link href='/'>
                            <Button>
                                <p>Login</p>
                            </Button>
                        </Link>

                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full lg:hidden"
                        >
                            <MenuIcon className="h-6 w-6" />
                            <span className="sr-only">Toggle navigation</span>
                        </Button>
                    </div>
                </div>
            </header>
            <main className="flex-1 flex-grow relative">
                <div style={{ backgroundImage: `url('${process.env.NEXT_PUBLIC_BASEURL}/container1.jpg')` }} className="absolute inset-0 opacity-45 -z-10" />
                {children}
            </main>
        </div>
    )
}


function MenuIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
    );
}

function MountainIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
        </svg>
    );
}