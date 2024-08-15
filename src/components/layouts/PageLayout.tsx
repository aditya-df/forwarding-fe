'use client'

export default function PageLayout({ children, title }: { children: React.ReactNode, title: string }) {
    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="mb-2 flex items-center justify-between">
                <h1 className="text-2xl font-bold">{title}</h1>
            </div>

            {children}
        </div>
    )
}