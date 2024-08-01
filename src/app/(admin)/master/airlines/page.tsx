/**
 * v0 by Vercel.
 * @see https://v0.dev/t/Iz9tCZs2gPm
 * Documentation: https://v0.dev/docs#integrating-generated-code-into-your-nextjs-app
 */
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

import { useStore } from '@/stores/airlines/useStore'

import Table from '@/components/layouts/table'

export default function Component() {
    const store = useStore()
    const { data: dataStore } = store

    useEffect(() => {
        store.getList({ page: 1, limit: 1 })
    }, [])

    const [searchTerm, setSearchTerm] = useState("")
    const [sortColumn, setSortColumn] = useState("Code")
    const [sortDirection, setSortDirection] = useState("asc")
    const [columnWidths, setColumnWidths] = useState({
        isDelete: 50,
        Code: 100,
        Int: 100,
        Airline: 200,
        "Entry date": 150,
    })
    const [showModal, setShowModal] = useState(false)
    const data = dataStore?.map((item) => {
        return {
            isDelete: item.isDeleted,
            Code: item.code,
            Int: item.airlineCode,
            Airline: item.airlineName,
            "Entry date": item.createdAt,
        }
    })
    const filteredData = data?.filter((item) =>
        Object.values(item).some((value) => value?.toString().toLowerCase().includes(searchTerm.toLowerCase())),
    )
    const sortedData = filteredData?.sort((a: { [key: string]: any }, b: { [key: string]: any }) => {
        const aValue = a[sortColumn]
        const bValue = b[sortColumn]
        if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
        if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
        return 0
    })
    const handleSort = (column: string) => {
        if (sortColumn === column) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc")
        } else {
            setSortColumn(column)
            setSortDirection("asc")
        }
    }
    const handleResize = (column: string, width: string) => {
        setColumnWidths((prevWidths) => ({
            ...prevWidths,
            [column]: width,
        }))
    }
    const handleCreateData = () => {
        setShowModal(true)
    }
    const handleCloseModal = () => {
        setShowModal(false)
    }
    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Master Airlines</h1>
                <div className="flex items-center">
                    <Button onClick={handleCreateData}>Create Data</Button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full table-auto">
                    <thead>
                        <tr>
                            <th
                                className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-gray-500 hover:bg-gray-100"
                                onClick={() => handleSort("isDelete")}
                            >
                                <div className="flex items-center">
                                    <span>Del</span>
                                    {sortColumn === "isDelete" && <ArrowUpDownIcon className="ml-2 h-4 w-4 text-gray-400" />}
                                </div>
                                <div className="mt-2">
                                    <Input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </th>
                            <th
                                className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-gray-500 hover:bg-gray-100"
                                onClick={() => handleSort("Code")}
                            >
                                <div className="flex items-center">
                                    <span>Code</span>
                                    {sortColumn === "Code" && <ArrowUpDownIcon className="ml-2 h-4 w-4 text-gray-400" />}
                                </div>
                                <div className="mt-2">
                                    <Input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </th>
                            <th
                                className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-gray-500 hover:bg-gray-100"
                                onClick={() => handleSort("Int")}
                            >
                                <div className="flex items-center">
                                    <span>Int</span>
                                    {sortColumn === "Int" && <ArrowUpDownIcon className="ml-2 h-4 w-4 text-gray-400" />}
                                </div>
                                <div className="mt-2">
                                    <Input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </th>
                            <th
                                className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-gray-500 hover:bg-gray-100"
                                onClick={() => handleSort("Airline")}
                            >
                                <div className="flex items-center">
                                    <span>Airline</span>
                                    {sortColumn === "Airline" && <ArrowUpDownIcon className="ml-2 h-4 w-4 text-gray-400" />}
                                </div>
                                <div className="mt-2">
                                    <Input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </th>
                            <th
                                className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-gray-500 hover:bg-gray-100"
                                onClick={() => handleSort("Entry date")}
                            >
                                <div className="flex items-center">
                                    <span>Entry date</span>
                                    {sortColumn === "Entry date" && <ArrowUpDownIcon className="ml-2 h-4 w-4 text-gray-400" />}
                                </div>
                                <div className="mt-2">
                                    <Input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedData?.map((item, index) => (
                            <tr
                                key={index}
                                className={`border-b border-gray-200 hover:bg-gray-100`}
                            >
                                <td className="px-4 py-3 text-sm font-medium" style={{ width: columnWidths.isDelete }}>
                                    {item.isDelete && (
                                        <TrashIcon className="h-5 w-5 text-red-500" />
                                    )}
                                </td>
                                <td className="px-4 py-3 text-sm font-medium" style={{ width: columnWidths.Code }}>
                                    {item.Code}
                                </td>
                                <td className="px-4 py-3 text-sm font-medium" style={{ width: columnWidths.Int }}>
                                    {item.Int}
                                </td>
                                <td className="px-4 py-3 text-sm font-medium" style={{ width: columnWidths.Airline }}>
                                    {item.Airline}
                                </td>
                                <td className="px-4 py-3 text-sm font-medium" style={{ width: columnWidths["Entry date"] }}>
                                    {item["Entry date"]}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {showModal && (
                <Dialog open={showModal} onOpenChange={handleCloseModal}>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Create New Data</DialogTitle>
                            <DialogDescription>Fill out the form to create a new data entry.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid items-center grid-cols-4 gap-4">
                                <Label htmlFor="code" className="text-right">
                                    Code
                                </Label>
                                <Input id="code" className="col-span-3" />
                            </div>
                            <div className="grid items-center grid-cols-4 gap-4">
                                <Label htmlFor="int" className="text-right">
                                    Int
                                </Label>
                                <Input id="int" className="col-span-3" />
                            </div>
                            <div className="grid items-center grid-cols-4 gap-4">
                                <Label htmlFor="airline" className="text-right">
                                    Airline
                                </Label>
                                <Input id="airline" className="col-span-3" />
                            </div>
                            <div className="grid items-center grid-cols-4 gap-4">
                                <Label htmlFor="entryDate" className="text-right">
                                    Entry Date
                                </Label>
                                <Input id="entryDate" className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">Create</Button>
                            <div>
                                <Button variant="ghost">Cancel</Button>
                            </div>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    )
}

function ArrowUpDownIcon(props: any) {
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
            <path d="m21 16-4 4-4-4" />
            <path d="M17 20V4" />
            <path d="m3 8 4-4 4 4" />
            <path d="M7 4v16" />
        </svg>
    )
}


function ArrowUpIcon(props: any) {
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
            <path d="m5 12 7-7 7 7" />
            <path d="M12 19V5" />
        </svg>
    )
}


function CircleCheckIcon(props: any) {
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
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    )
}


function TrashIcon(props: any) {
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
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
        </svg>
    )
}


function XIcon(props: any) {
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
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
        </svg>
    )
}