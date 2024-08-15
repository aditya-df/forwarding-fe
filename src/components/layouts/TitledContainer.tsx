export default function TitleContainer({ children, title, className }: { children: React.ReactNode, title: string, className?: string }) {
    return (
        <div className={["border rounded", className].join(' ')}>
            <h1 className='py-1 px-2 bg-blue-50 text-blue-500 font-semibold'>{title}</h1>
            <div className="p-2 overflow-y-auto space-y-2">
                {children}
            </div>
        </div>
    )
}