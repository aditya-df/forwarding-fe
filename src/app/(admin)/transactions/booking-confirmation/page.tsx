"use client"

import { useEffect, useState } from 'react'
import { ColDef } from "ag-grid-community";

import { useStore } from '@/stores/vessels/useStore'
import { Data } from '@/stores/vessels/model';
import { dateFormat } from '@/lib/utils'

import Table from '@/components/layouts/table'
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Cross2Icon, FilePlusIcon } from '@radix-ui/react-icons';
import { Textarea } from "@/components/ui/textarea"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { BsFillQuestionCircleFill } from "react-icons/bs";
import { FaRegCopy } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa6";
import { MdBlock } from "react-icons/md";
import { IoMdPrint } from "react-icons/io";

import ModalConfirmation from '@/components/widget/modal/modalConfirmation';
import ModalNotification from '@/components/widget/modal/modalNotification';

interface modal {
    open: boolean
    save: (data: any) => void
    close: () => void
    data?: any
}
function ModalCreate({ open, save, close, data }: modal) {
    const [mutatedData, setMutatedData] = useState(new Data())
    useEffect(() => {
        setMutatedData({ ...data })
    }, [data])

    const [columnDefs, setColumnDefs] = useState<ColDef[]>([
        { field: "internationalCode", headerName: 'Int. Country', cellStyle: { textAlign: 'center' } },
        { field: "name", headerName: 'Country Name' },
    ])
    const [airportColumn, setAirportColumn] = useState<ColDef[]>([
        { field: "internationalCode", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "name", headerName: 'Name' },
        { field: "name", headerName: 'Int' },
        { field: "name", headerName: 'CityName' },
    ])
    const [customerColumn, setCustomerColumn] = useState<ColDef[]>([
        { field: "internationalCode", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "name", headerName: 'Name' },
        { field: "name", headerName: 'Address' },
    ])
    const [customer1Column, setCustomer1Column] = useState<ColDef[]>([
        { field: "internationalCode", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "name", headerName: 'Name' },
    ])
    const [shipperColumn, setShipperColumn] = useState<ColDef[]>([
        { field: "internationalCode", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "name", headerName: 'Name' },
        { field: "name", headerName: 'Address' },
    ])
    const [bookingPartyColumn, setBookingPartyColumn] = useState<ColDef[]>([
        { field: "internationalCode", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "name", headerName: 'Name' },
        { field: "name", headerName: 'Address' },
    ])
    const [incomeColumn, setIncomeColumn] = useState<ColDef[]>([
        { field: "internationalCode", headerName: 'Type', cellStyle: { textAlign: 'center' } },
        { field: "name", headerName: 'Customer' },
        { field: "name", headerName: 'Description' },
        { field: "name", headerName: 'Amount USD' },
        { field: "name", headerName: 'Amount IDR' },
        { field: "name", headerName: 'CTC' },
        { field: "name", headerName: 'Sign' },
    ])

    return (
        <Dialog open={open} onOpenChange={close}>
            <DialogContent className="min-w-[100vw] max-h-[95vh] overflow-y-auto pt-0">
                <DialogHeader className='sticky top-0 bg-background pt-6 pb-2 border-b'>
                    <DialogTitle>Booking Confirmation - Detail</DialogTitle>
                    <DialogDescription className='mt-2'>
                        <Button onClick={() => save(mutatedData)} variant={'ghost'} size={'sm'} type='submit' className='hover:bg-gray-200'>
                            <FilePlusIcon className="mr-2 h-4 w-4" />Save
                        </Button>
                        <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                            <Cross2Icon className="mr-2 h-4 w-4" />Back
                        </Button>
                        <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                            <IoMdPrint className="mr-2 h-4 w-4" />Print
                        </Button>
                        <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                            <FaCheck className="mr-2 h-4 w-4" />Approval
                        </Button>
                        <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                            <Cross2Icon className="mr-2 h-4 w-4" />Add New
                        </Button>
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-12 gap-y-4">
                    <div className="row-span-4 col-span-4 grid gap-4 py-4">
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="code" className="text-right">
                                Booking Number
                            </Label>
                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="int-name" className="text-right">
                                Reference
                            </Label>
                            <Input
                                id="int-name"
                                className="col-span-3"
                                value={mutatedData.airlineCode}
                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="initial-company" className="text-right">
                                Booking Date
                            </Label>
                            <Input
                                id="initial-company"
                                className="col-span-3"
                                value={mutatedData.airlineName}
                                onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="initial-company" className="text-right">
                                Job Type
                            </Label>
                            <Select>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="User Type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="light">Sea Export</SelectItem>
                                    <SelectItem value="light">Sea Import</SelectItem>
                                    <SelectItem value="light">Air Export</SelectItem>
                                    <SelectItem value="light">Air Import</SelectItem>
                                    <SelectItem value="light">PPJK Sea Export</SelectItem>
                                    <SelectItem value="light">PPJK Sea Import</SelectItem>
                                    <SelectItem value="light">PPJK Air Export</SelectItem>
                                    <SelectItem value="light">Domestic</SelectItem>
                                    <SelectItem value="light">Trucking</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="initial-company" className="text-right">
                                Principle By
                            </Label>
                            <Select>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="User Type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="light">User</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="initial-company" className="text-right">
                                Ref. SI from Shipper
                            </Label>
                            <Input
                                id="initial-company"
                                className="col-span-3"
                                value={mutatedData.airlineName}
                                onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                            />
                        </div>

                        <div className="border rounded">
                            <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Customer</h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="city" className="text-right">
                                        Name
                                    </Label>
                                    <div className="col-span-3 flex gap-2">
                                        <Input id="continent_code" className="w-16" disabled />
                                        <Dialog>
                                            <DialogTrigger>
                                                <Button variant={'outline'}>:</Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <div className="mb-2 flex items-center justify-between">
                                                    <h1 className="text-2xl font-bold">List Customer</h1>
                                                </div>
                                                <Table
                                                    columnDefs={customerColumn}
                                                    dataOnly
                                                />
                                            </DialogContent>
                                        </Dialog>
                                        <Input id="continent_name" className="flex-1" disabled />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Address
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.airlineName}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        PIC
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.airlineName}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Email
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.airlineName}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Phone
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.airlineName}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Credit Term
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.airlineName}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="border rounded">
                            <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Booking Party</h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="city" className="text-right">
                                        Name
                                    </Label>
                                    <div className="col-span-3 flex gap-2">
                                        <Input id="continent_code" className="w-16" disabled />
                                        <Dialog>
                                            <DialogTrigger>
                                                <Button variant={'outline'}>:</Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <div className="mb-2 flex items-center justify-between">
                                                    <h1 className="text-2xl font-bold">List Booking Party</h1>
                                                </div>
                                                <Table
                                                    columnDefs={bookingPartyColumn}
                                                    dataOnly
                                                />
                                            </DialogContent>
                                        </Dialog>
                                        <Input id="continent_name" className="flex-1" disabled />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Address
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.airlineName}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-start-6 col-span-7 grid grid-cols-4 gap-x-4">
                        <div className="border rounded">
                            <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Booking Status</h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="User Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="light">User</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="border rounded">
                            <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Approval Date</h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <Input
                                    id="int-name"
                                    className="col-span-3"
                                    value={mutatedData.airlineCode}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="col-span-2 border rounded">
                            <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Shipment Status</h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <div className="col-span-3 flex flex-wrap gap-x-4 gap-y-3">
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id="agent" />
                                            <label
                                                htmlFor="agent"
                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                Freehand
                                            </label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id="shipper" />
                                            <label
                                                htmlFor="shipper"
                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                Nominate
                                            </label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id="consignee" />
                                            <label
                                                htmlFor="consignee"
                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                Corporate
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <hr />
                                <div className="grid grid-cols-6 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right col-span-2">
                                        Marketing Name
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.airlineName}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                    />
                                    <Checkbox id="agent" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border rounded col-start-7 col-span-5">
                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Shipper</h1>
                        <div className="p-2 overflow-y-auto space-y-2">
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="city" className="text-right">
                                    Name
                                </Label>
                                <div className="col-span-3 flex gap-2">
                                    <Input id="continent_code" className="w-16" disabled />
                                    <Dialog>
                                        <DialogTrigger>
                                            <Button variant={'outline'}>:</Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <div className="mb-2 flex items-center justify-between">
                                                <h1 className="text-2xl font-bold">List Shipper</h1>
                                            </div>
                                            <Table
                                                columnDefs={shipperColumn}
                                                dataOnly
                                            />
                                        </DialogContent>
                                    </Dialog>
                                    <Input id="continent_name" className="flex-1" disabled />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="initial-company" className="text-right">
                                    Address
                                </Label>
                                <Input
                                    id="initial-company"
                                    className="col-span-3"
                                    value={mutatedData.airlineName}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="border rounded row-start-3 col-start-7 col-span-5">
                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Consignee</h1>
                        <div className="p-2 overflow-y-auto space-y-2">
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="city" className="text-right">
                                    Name
                                </Label>
                                <div className="col-span-3 flex gap-2">
                                    <Input id="continent_code" className="w-16" disabled />
                                    <Dialog>
                                        <DialogTrigger>
                                            <Button variant={'outline'}>:</Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <div className="mb-2 flex items-center justify-between">
                                                <h1 className="text-2xl font-bold">Country</h1>
                                            </div>
                                            {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                        </DialogContent>
                                    </Dialog>
                                    <Input id="continent_name" className="flex-1" disabled />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="initial-company" className="text-right">
                                    Address
                                </Label>
                                <Input
                                    id="initial-company"
                                    className="col-span-3"
                                    value={mutatedData.airlineName}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-y-4">
                    <div className="col-span-10 grid gap-4 py-4">
                        <Tabs defaultValue="details" className='border'>
                            <TabsList>
                                <TabsTrigger value="details">Details</TabsTrigger>
                                <TabsTrigger value="cargo">Cargo</TabsTrigger>
                                <TabsTrigger value="estimated">Estimated Profit Loss</TabsTrigger>
                            </TabsList>
                            <TabsContent value="details" className='grid gap-y-8 pb-6'>
                                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Place of Receipt
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="continent_code" className="w-16" disabled />
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button variant={'outline'}>:</Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Country</h1>
                                                    </div>
                                                    {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                </DialogContent>
                                            </Dialog>
                                            <Input id="continent_name" className="flex-1" disabled />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Place of Delivery
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="continent_code" className="w-16" disabled />
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button variant={'outline'}>:</Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Country</h1>
                                                    </div>
                                                    {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                </DialogContent>
                                            </Dialog>
                                            <Input id="continent_name" className="flex-1" disabled />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Port of Loading
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="continent_code" className="w-16" disabled />
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button variant={'outline'}>:</Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Country</h1>
                                                    </div>
                                                    {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                </DialogContent>
                                            </Dialog>
                                            <Input id="continent_name" className="flex-1" disabled />
                                        </div>
                                    </div>


                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Port of Discharge
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="continent_code" className="w-16" disabled />
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button variant={'outline'}>:</Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Country</h1>
                                                    </div>
                                                    {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                </DialogContent>
                                            </Dialog>
                                            <Input id="continent_name" className="flex-1" disabled />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Airport Departure
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="continent_code" className="w-16" disabled />
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button variant={'outline'}>:</Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">List Airport</h1>
                                                    </div>
                                                    <Table
                                                        columnDefs={airportColumn}
                                                        dataOnly
                                                        loading={false}
                                                    />
                                                </DialogContent>
                                            </Dialog>
                                            <Input id="continent_name" className="flex-1" disabled />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Airport Destination
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="continent_code" className="w-16" disabled />
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button variant={'outline'}>:</Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Country</h1>
                                                    </div>
                                                    {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                </DialogContent>
                                            </Dialog>
                                            <Input id="continent_name" className="flex-1" disabled />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="code" className="text-right">
                                            Final Destination
                                        </Label>
                                        <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                    </div>
                                </div>

                                <div className="h-1 border-t border-gray-200 border-dashed"></div>

                                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                                    <div className="row-span-3 grid gap-y-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                ETD
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                ETA
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Agent Name
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="continent_code" className="w-16" disabled />
                                                <Dialog>
                                                    <DialogTrigger>
                                                        <Button variant={'outline'}>:</Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <div className="mb-2 flex items-center justify-between">
                                                            <h1 className="text-2xl font-bold">Country</h1>
                                                        </div>
                                                        {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                    </DialogContent>
                                                </Dialog>
                                                <Input id="continent_name" className="flex-1" disabled />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                EMKL Name
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="continent_code" className="w-16" disabled />
                                                <Dialog>
                                                    <DialogTrigger>
                                                        <Button variant={'outline'}>:</Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <div className="mb-2 flex items-center justify-between">
                                                            <h1 className="text-2xl font-bold">Country</h1>
                                                        </div>
                                                        {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                    </DialogContent>
                                                </Dialog>
                                                <Input id="continent_name" className="flex-1" disabled />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Depo Name
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="continent_code" className="w-16" disabled />
                                                <Dialog>
                                                    <DialogTrigger>
                                                        <Button variant={'outline'}>:</Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <div className="mb-2 flex items-center justify-between">
                                                            <h1 className="text-2xl font-bold">Country</h1>
                                                        </div>
                                                        {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                    </DialogContent>
                                                </Dialog>
                                                <Input id="continent_name" className="flex-1" disabled />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Carrier Name
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="continent_code" className="w-16" disabled />
                                                <Dialog>
                                                    <DialogTrigger>
                                                        <Button variant={'outline'}>:</Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <div className="mb-2 flex items-center justify-between">
                                                            <h1 className="text-2xl font-bold">Country</h1>
                                                        </div>
                                                        {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                    </DialogContent>
                                                </Dialog>
                                                <Input id="continent_name" className="flex-1" disabled />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="int-name" className="text-right">
                                                Service Type
                                            </Label>
                                            <RadioGroup defaultValue="option-one" className="col-span-3 grid grid-cols-3 gap-x-4 gap-y-3 p-2 border">
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-one" id="option-one" />
                                                    <Label htmlFor="option-one">CY-CY</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-two" id="option-two" />
                                                    <Label htmlFor="option-two">CY-DOOR</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-three" id="option-three" />
                                                    <Label htmlFor="option-three">DOOR-CY</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-four" id="option-four" />
                                                    <Label htmlFor="option-four">DOOR-DOOR</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-five" id="option-five" />
                                                    <Label htmlFor="option-five">None</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="int-name" className="text-right">
                                                Freight
                                            </Label>
                                            <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-one" id="option-one" />
                                                    <Label htmlFor="option-one">Collect</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-two" id="option-two" />
                                                    <Label htmlFor="option-two">Prepaid</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="int-name" className="text-right">
                                                Volume
                                            </Label>
                                            <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-one" id="option-one" />
                                                    <Label htmlFor="option-one">FCL</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-two" id="option-two" />
                                                    <Label htmlFor="option-two">LCL</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-three" id="option-three" />
                                                    <Label htmlFor="option-three">OTHER</Label>
                                                </div>
                                            </RadioGroup>
                                            <div className="col-start-2 col-span-3 flex gap-2 flex-wrap p-2 border">
                                                <div className="flex gap-x-2 items-center">
                                                    <Input id="code" className="w-16" disabled value={mutatedData.id} />
                                                    <Label htmlFor="code" className="text-right">
                                                        x 20
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input id="code" className="w-16" disabled value={mutatedData.id} />
                                                    <Label htmlFor="code" className="text-right">
                                                        x 40
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input id="code" className="w-16" disabled value={mutatedData.id} />
                                                    <Label htmlFor="code" className="text-right">
                                                        x HC
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input id="code" className="w-20" disabled value={mutatedData.id} />
                                                    <Label htmlFor="code" className="text-right">
                                                        x CBM
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input id="code" className="w-20" disabled value={mutatedData.id} />
                                                    <Label htmlFor="code" className="text-right">
                                                        x KGS
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input id="code" className="w-20" disabled value={mutatedData.id} />
                                                    <Label htmlFor="code" className="text-right">
                                                        x Collie
                                                    </Label>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="initial-company" className="text-right">
                                                Container Type
                                            </Label>
                                            <Select>
                                                <SelectTrigger className="w-[180px]">
                                                    <SelectValue placeholder="Container Type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="light">GP (GENERAL PURPOSE)</SelectItem>
                                                    <SelectItem value="light">HC (HIGH CUBE)</SelectItem>
                                                    <SelectItem value="light">FR (FLAT RACK)</SelectItem>
                                                    <SelectItem value="light">OT (OPEN TOP)</SelectItem>
                                                    <SelectItem value="light">GOH (GARMENT ON HANGER)</SelectItem>
                                                    <SelectItem value="light">ISO (ISOTANK)</SelectItem>
                                                    <SelectItem value="light">NOR (NON OPERATING REEFER)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>


                                    <div className="grid gap-y-2 grid-cols-2 gap-x-4 p-2">
                                        <div className="grid gap-y-2">
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <Label htmlFor="city" className="text-right">
                                                    Vessel
                                                </Label>
                                                <div className="col-span-3 flex gap-2">
                                                    <Input id="continent_name" className="flex-1" disabled />
                                                    <Dialog>
                                                        <DialogTrigger>
                                                            <Button variant={'outline'}>:</Button>
                                                        </DialogTrigger>
                                                        <DialogContent>
                                                            <div className="mb-2 flex items-center justify-between">
                                                                <h1 className="text-2xl font-bold">Country</h1>
                                                            </div>
                                                            {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                        </DialogContent>
                                                    </Dialog>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <Label htmlFor="city" className="text-right">
                                                    Airline
                                                </Label>
                                                <div className="col-span-3 flex gap-2">
                                                    <Input id="continent_name" className="flex-1" disabled />
                                                    <Dialog>
                                                        <DialogTrigger>
                                                            <Button variant={'outline'}>:</Button>
                                                        </DialogTrigger>
                                                        <DialogContent>
                                                            <div className="mb-2 flex items-center justify-between">
                                                                <h1 className="text-2xl font-bold">Country</h1>
                                                            </div>
                                                            {/* <Table
                                                    rowData={citiesData}
                                                    columnDefs={columnDefs}
                                                    dataOnly
                                                    setRowSelection={setCitySelected}
                                                /> */}
                                                        </DialogContent>
                                                    </Dialog>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid gap-y-2">
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <Label htmlFor="code" className="text-right">
                                                    Voyage No
                                                </Label>
                                                <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <Label htmlFor="code" className="text-right">
                                                    Flight No
                                                </Label>
                                                <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid gap-y-2 p-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Stuffing Date
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Place of Stuffing
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Stuffing Note
                                            </Label>
                                            <Textarea className='col-span-3' />
                                        </div>
                                    </div>
                                </div>

                                <div className="h-1 border-t border-gray-200 border-dashed"></div>

                                <div className="grid grid-cols-3">
                                    <div className="col-span-2 grid gap-y-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="int-name" className="text-right">
                                                Freight
                                            </Label>
                                            <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-one" id="option-one" />
                                                    <Label htmlFor="option-one">Collect</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="option-two" id="option-two" />
                                                    <Label htmlFor="option-two">Prepaid</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Remark
                                            </Label>
                                            <Textarea className='col-span-3' />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="cargo" className='grid gap-y-8 pb-6'>
                                <div className="grid grid-cols-3">
                                    <div className="col-span-2 grid gap-y-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Marks Number
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Cargo Description
                                            </Label>
                                            <Textarea className='col-span-3' />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Number of Packages
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="initial-company" className="text-right">
                                                Packaging Type
                                            </Label>
                                            <Select>
                                                <SelectTrigger className="w-[180px]">
                                                    <SelectValue placeholder="Packaging Type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="light">GPL - General Packaging</SelectItem>
                                                    <SelectItem value="light">ALU - ALUMINIUM PLT(S)</SelectItem>
                                                    <SelectItem value="light">BAG - BAG(S)</SelectItem>
                                                    <SelectItem value="light">BLE - BALE(S)</SelectItem>
                                                    <SelectItem value="light">BOX - BOX(ES)</SelectItem>
                                                    <SelectItem value="light">CS - CASE (S)</SelectItem>
                                                    <SelectItem value="light">CTN - CARTON(S)</SelectItem>
                                                    <SelectItem value="light">EA - EACH</SelectItem>
                                                    <SelectItem value="light">LCL - CBM</SelectItem>
                                                    <SelectItem value="light">PAL - PAL(S)</SelectItem>
                                                    <SelectItem value="light">PCS - PIECE(S)</SelectItem>
                                                    <SelectItem value="light">PKG - PACKAGE(S)</SelectItem>
                                                    <SelectItem value="light">PLT - PALLET(S)</SelectItem>
                                                    <SelectItem value="light">PLY - PLYWOOD(S)</SelectItem>
                                                    <SelectItem value="light">ROL- ROLL(S)</SelectItem>
                                                    <SelectItem value="light">UNT - UNIT(S)</SelectItem>
                                                    <SelectItem value="light">WCR - WOODEN CRATE(S)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Gross Weight
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Volume
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Chargable Weight / Volume
                                            </Label>
                                            <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Special Instruction
                                            </Label>
                                            <Textarea className='col-span-3' />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="estimated" className='grid gap-y-8 pb-6'>
                                <div className="grid grid-cols-11 gap-4">
                                    <div className="col-start-3 border rounded">
                                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Rate</h1>
                                        <div className="p-2 overflow-y-auto space-y-2">
                                            <Input
                                                id="int-name"
                                                className="col-span-3"
                                                value={mutatedData.airlineCode}
                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-2 border rounded">
                                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Margin Ratio - Profit</h1>
                                        <div className="p-2 overflow-y-auto space-y-2">
                                            <Input
                                                id="int-name"
                                                className="col-span-3"
                                                value={mutatedData.airlineCode}
                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-2 border rounded">
                                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Margin Ratio - Cost</h1>
                                        <div className="p-2 overflow-y-auto space-y-2">
                                            <Input
                                                id="int-name"
                                                className="col-span-3"
                                                value={mutatedData.airlineCode}
                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-4 border rounded">
                                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Total Estimated P/L</h1>
                                        <div className="flex justify-between">
                                            <div className="p-2 overflow-y-auto space-y-2 flex items-center gap-x-2">
                                                <Label htmlFor="initial-company" className="text-right">
                                                    USD
                                                </Label>
                                                <Input
                                                    id="int-name"
                                                    className="col-span-3"
                                                    value={mutatedData.airlineCode}
                                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                />
                                            </div>
                                            <div className="p-2 overflow-y-auto space-y-2 flex items-center gap-x-2">
                                                <Label htmlFor="initial-company" className="text-right">
                                                    IDR
                                                </Label>
                                                <Input
                                                    id="int-name"
                                                    className="col-span-3"
                                                    value={mutatedData.airlineCode}
                                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-span-4 border rounded">
                                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Selling - Buying Rate (USD)</h1>
                                        <div className="p-2 space-y-2">
                                            <div className="grid grid-cols-4 gap-x-2">
                                                <Label htmlFor="initial-company" className="text-right">
                                                    Buying Rate
                                                </Label>
                                                <Input
                                                    id="int-name"
                                                    className="col-span-3"
                                                    value={mutatedData.airlineCode}
                                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                />
                                            </div>
                                            <div className="grid grid-cols-4 gap-x-2">
                                                <Label htmlFor="initial-company" className="text-right">
                                                    Selling Rate
                                                </Label>
                                                <Input
                                                    id="int-name"
                                                    className="col-span-3"
                                                    value={mutatedData.airlineCode}
                                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-4 border rounded">
                                    <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Income</h1>
                                    <div className="p-2 space-y-2">
                                        <Table
                                            columnDefs={incomeColumn}
                                            dataOnly
                                            loading={false}
                                        />
                                    </div>

                                    <div className="flex justify-between px-4 pb-2">
                                        <div className="flex gap-x-2">
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                        Add
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className='min-w-[70vw]'>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Profit Loss Detail - Income</h1>
                                                    </div>
                                                    <table>
                                                        <tr>
                                                            <td className='border p-2'>Type</td>
                                                            <td className='border p-2'>
                                                                <Select>
                                                                    <SelectTrigger className="w-[180px]">
                                                                        <SelectValue />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectItem value="light">Sea Export</SelectItem>
                                                                        <SelectItem value="light">Sea Import</SelectItem>
                                                                        <SelectItem value="light">Air Export</SelectItem>
                                                                        <SelectItem value="light">Air Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Export</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Air Export</SelectItem>
                                                                        <SelectItem value="light">Domestic</SelectItem>
                                                                        <SelectItem value="light">Trucking</SelectItem>
                                                                    </SelectContent>
                                                                </Select>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Customer / Vendor Name</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Customer</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Account</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Account</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Description</td>
                                                            <td className='border p-2'>
                                                                <Textarea id="continent_code" className="w-full" disabled />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Currency</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-x-4">
                                                                    <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                                            <Label htmlFor="option-one">USD</Label>
                                                                        </div>
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                                            <Label htmlFor="option-two">IDR</Label>
                                                                        </div>
                                                                    </RadioGroup>

                                                                    <div className="flex items-center space-x-2 border p-2">
                                                                        <Checkbox id="agent" />
                                                                        <label
                                                                            htmlFor="agent"
                                                                            className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                        >
                                                                            Cost to Cost
                                                                        </label>
                                                                    </div>

                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original USD
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original Rate
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Quantity Unit</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />

                                                                    <div className="flex items-center gap-x-2 p-2 border">
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                +
                                                                            </label>
                                                                        </div>
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                -
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Per Unit Cost</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Amount</td>

                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </DialogContent>
                                            </Dialog>
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                        Edit
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className='min-w-[70vw]'>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Profit Loss Detail - Income</h1>
                                                    </div>
                                                    <table>
                                                        <tr>
                                                            <td className='border p-2'>Type</td>
                                                            <td className='border p-2'>
                                                                <Select>
                                                                    <SelectTrigger className="w-[180px]">
                                                                        <SelectValue />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectItem value="light">Sea Export</SelectItem>
                                                                        <SelectItem value="light">Sea Import</SelectItem>
                                                                        <SelectItem value="light">Air Export</SelectItem>
                                                                        <SelectItem value="light">Air Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Export</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Air Export</SelectItem>
                                                                        <SelectItem value="light">Domestic</SelectItem>
                                                                        <SelectItem value="light">Trucking</SelectItem>
                                                                    </SelectContent>
                                                                </Select>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Customer / Vendor Name</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Customer</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Account</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Account</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Description</td>
                                                            <td className='border p-2'>
                                                                <Textarea id="continent_code" className="w-full" disabled />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Currency</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-x-4">
                                                                    <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                                            <Label htmlFor="option-one">USD</Label>
                                                                        </div>
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                                            <Label htmlFor="option-two">IDR</Label>
                                                                        </div>
                                                                    </RadioGroup>

                                                                    <div className="flex items-center space-x-2 border p-2">
                                                                        <Checkbox id="agent" />
                                                                        <label
                                                                            htmlFor="agent"
                                                                            className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                        >
                                                                            Cost to Cost
                                                                        </label>
                                                                    </div>

                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original USD
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original Rate
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Quantity Unit</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />

                                                                    <div className="flex items-center gap-x-2 p-2 border">
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                +
                                                                            </label>
                                                                        </div>
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                -
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Per Unit Cost</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Amount</td>

                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </DialogContent>
                                            </Dialog>
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                        Delete
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className='min-w-[70vw]'>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Profit Loss Detail - Income</h1>
                                                    </div>
                                                    <table>
                                                        <tr>
                                                            <td className='border p-2'>Type</td>
                                                            <td className='border p-2'>
                                                                <Select>
                                                                    <SelectTrigger className="w-[180px]">
                                                                        <SelectValue />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectItem value="light">Sea Export</SelectItem>
                                                                        <SelectItem value="light">Sea Import</SelectItem>
                                                                        <SelectItem value="light">Air Export</SelectItem>
                                                                        <SelectItem value="light">Air Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Export</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Air Export</SelectItem>
                                                                        <SelectItem value="light">Domestic</SelectItem>
                                                                        <SelectItem value="light">Trucking</SelectItem>
                                                                    </SelectContent>
                                                                </Select>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Customer / Vendor Name</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Customer</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Account</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Account</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Description</td>
                                                            <td className='border p-2'>
                                                                <Textarea id="continent_code" className="w-full" disabled />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Currency</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-x-4">
                                                                    <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                                            <Label htmlFor="option-one">USD</Label>
                                                                        </div>
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                                            <Label htmlFor="option-two">IDR</Label>
                                                                        </div>
                                                                    </RadioGroup>

                                                                    <div className="flex items-center space-x-2 border p-2">
                                                                        <Checkbox id="agent" />
                                                                        <label
                                                                            htmlFor="agent"
                                                                            className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                        >
                                                                            Cost to Cost
                                                                        </label>
                                                                    </div>

                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original USD
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original Rate
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Quantity Unit</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />

                                                                    <div className="flex items-center gap-x-2 p-2 border">
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                +
                                                                            </label>
                                                                        </div>
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                -
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Per Unit Cost</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Amount</td>

                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </DialogContent>
                                            </Dialog>
                                        </div>

                                        <div className="flex gap-x-2">
                                            <div className="col-start-3 border rounded">
                                                <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Total Income USD</h1>
                                                <div className="p-2 overflow-y-auto space-y-2">
                                                    <Input
                                                        id="int-name"
                                                        className="col-span-3"
                                                        value={mutatedData.airlineCode}
                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-start-3 border rounded">
                                                <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Total Income IDR</h1>
                                                <div className="p-2 overflow-y-auto space-y-2">
                                                    <Input
                                                        id="int-name"
                                                        className="col-span-3"
                                                        value={mutatedData.airlineCode}
                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-4 border rounded">
                                    <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Cost</h1>
                                    <div className="p-2 space-y-2">
                                        <Table
                                            columnDefs={incomeColumn}
                                            dataOnly
                                            loading={false}
                                        />
                                    </div>

                                    <div className="flex justify-between px-4 pb-2">
                                        <div className="flex gap-x-2">
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                        Add
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className='min-w-[70vw]'>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Profit Loss Detail - Cost</h1>
                                                    </div>
                                                    <table>
                                                        <tr>
                                                            <td className='border p-2'>Type</td>
                                                            <td className='border p-2'>
                                                                <Select>
                                                                    <SelectTrigger className="w-[180px]">
                                                                        <SelectValue />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectItem value="light">Sea Export</SelectItem>
                                                                        <SelectItem value="light">Sea Import</SelectItem>
                                                                        <SelectItem value="light">Air Export</SelectItem>
                                                                        <SelectItem value="light">Air Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Export</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Air Export</SelectItem>
                                                                        <SelectItem value="light">Domestic</SelectItem>
                                                                        <SelectItem value="light">Trucking</SelectItem>
                                                                    </SelectContent>
                                                                </Select>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Customer / Vendor Name</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Customer</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Account</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Account</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Description</td>
                                                            <td className='border p-2'>
                                                                <Textarea id="continent_code" className="w-full" disabled />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Currency</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-x-4">
                                                                    <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                                            <Label htmlFor="option-one">USD</Label>
                                                                        </div>
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                                            <Label htmlFor="option-two">IDR</Label>
                                                                        </div>
                                                                    </RadioGroup>

                                                                    <div className="flex items-center space-x-2 border p-2">
                                                                        <Checkbox id="agent" />
                                                                        <label
                                                                            htmlFor="agent"
                                                                            className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                        >
                                                                            Cost to Cost
                                                                        </label>
                                                                    </div>

                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original USD
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original Rate
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Quantity Unit</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />

                                                                    <div className="flex items-center gap-x-2 p-2 border">
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                +
                                                                            </label>
                                                                        </div>
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                -
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Per Unit Cost</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Amount</td>

                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </DialogContent>
                                            </Dialog>
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                        Edit
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className='min-w-[70vw]'>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Profit Loss Detail - Cost</h1>
                                                    </div>
                                                    <table>
                                                        <tr>
                                                            <td className='border p-2'>Type</td>
                                                            <td className='border p-2'>
                                                                <Select>
                                                                    <SelectTrigger className="w-[180px]">
                                                                        <SelectValue />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectItem value="light">Sea Export</SelectItem>
                                                                        <SelectItem value="light">Sea Import</SelectItem>
                                                                        <SelectItem value="light">Air Export</SelectItem>
                                                                        <SelectItem value="light">Air Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Export</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Air Export</SelectItem>
                                                                        <SelectItem value="light">Domestic</SelectItem>
                                                                        <SelectItem value="light">Trucking</SelectItem>
                                                                    </SelectContent>
                                                                </Select>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Customer / Vendor Name</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Customer</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Account</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Account</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Description</td>
                                                            <td className='border p-2'>
                                                                <Textarea id="continent_code" className="w-full" disabled />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Currency</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-x-4">
                                                                    <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                                            <Label htmlFor="option-one">USD</Label>
                                                                        </div>
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                                            <Label htmlFor="option-two">IDR</Label>
                                                                        </div>
                                                                    </RadioGroup>

                                                                    <div className="flex items-center space-x-2 border p-2">
                                                                        <Checkbox id="agent" />
                                                                        <label
                                                                            htmlFor="agent"
                                                                            className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                        >
                                                                            Cost to Cost
                                                                        </label>
                                                                    </div>

                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original USD
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original Rate
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Quantity Unit</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />

                                                                    <div className="flex items-center gap-x-2 p-2 border">
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                +
                                                                            </label>
                                                                        </div>
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                -
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Per Unit Cost</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Amount</td>

                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </DialogContent>
                                            </Dialog>
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                        Delete
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className='min-w-[70vw]'>
                                                    <div className="mb-2 flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">Profit Loss Detail - Cost</h1>
                                                    </div>
                                                    <table>
                                                        <tr>
                                                            <td className='border p-2'>Type</td>
                                                            <td className='border p-2'>
                                                                <Select>
                                                                    <SelectTrigger className="w-[180px]">
                                                                        <SelectValue />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectItem value="light">Sea Export</SelectItem>
                                                                        <SelectItem value="light">Sea Import</SelectItem>
                                                                        <SelectItem value="light">Air Export</SelectItem>
                                                                        <SelectItem value="light">Air Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Export</SelectItem>
                                                                        <SelectItem value="light">PPJK Sea Import</SelectItem>
                                                                        <SelectItem value="light">PPJK Air Export</SelectItem>
                                                                        <SelectItem value="light">Domestic</SelectItem>
                                                                        <SelectItem value="light">Trucking</SelectItem>
                                                                    </SelectContent>
                                                                </Select>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Customer / Vendor Name</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Customer</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Account</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-2">
                                                                    <Input id="continent_code" className="w-16" disabled />
                                                                    <Dialog>
                                                                        <DialogTrigger>
                                                                            <Button variant={'outline'}>:</Button>
                                                                        </DialogTrigger>
                                                                        <DialogContent>
                                                                            <div className="mb-2 flex items-center justify-between">
                                                                                <h1 className="text-2xl font-bold">List Account</h1>
                                                                            </div>
                                                                            <Table
                                                                                columnDefs={customer1Column}
                                                                                dataOnly
                                                                                loading={false}
                                                                            />
                                                                        </DialogContent>
                                                                    </Dialog>
                                                                    <Input id="continent_name" className="flex-1" disabled />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Description</td>
                                                            <td className='border p-2'>
                                                                <Textarea id="continent_code" className="w-full" disabled />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Currency</td>
                                                            <td className='border p-2'>
                                                                <div className="flex gap-x-4">
                                                                    <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                                            <Label htmlFor="option-one">USD</Label>
                                                                        </div>
                                                                        <div className="flex items-center space-x-2">
                                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                                            <Label htmlFor="option-two">IDR</Label>
                                                                        </div>
                                                                    </RadioGroup>

                                                                    <div className="flex items-center space-x-2 border p-2">
                                                                        <Checkbox id="agent" />
                                                                        <label
                                                                            htmlFor="agent"
                                                                            className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                        >
                                                                            Cost to Cost
                                                                        </label>
                                                                    </div>

                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original USD
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label htmlFor="initial-company" className="text-right">
                                                                                Original Rate
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                value={mutatedData.airlineCode}
                                                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Quantity Unit</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />

                                                                    <div className="flex items-center gap-x-2 p-2 border">
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                +
                                                                            </label>
                                                                        </div>
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="agent" />
                                                                            <label
                                                                                htmlFor="agent"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                -
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Per Unit Cost</td>
                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className='border p-2'>Amount</td>

                                                            <td className='border p-2'>
                                                                <div className="flex justify-between">
                                                                    <Input
                                                                        id="int-name"
                                                                        className="w-64"
                                                                        value={mutatedData.airlineCode}
                                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </DialogContent>
                                            </Dialog>
                                        </div>

                                        <div className="flex gap-x-2">
                                            <div className="col-start-3 border rounded">
                                                <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Total Cost USD</h1>
                                                <div className="p-2 overflow-y-auto space-y-2">
                                                    <Input
                                                        id="int-name"
                                                        className="col-span-3"
                                                        value={mutatedData.airlineCode}
                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-start-3 border rounded">
                                                <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Total Cost IDR</h1>
                                                <div className="p-2 overflow-y-auto space-y-2">
                                                    <Input
                                                        id="int-name"
                                                        className="col-span-3"
                                                        value={mutatedData.airlineCode}
                                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default function AirlinePage() {
    const store = useStore()
    const { data: dataStore, loading } = store

    const [page, setPage] = useState(1)
    const [limit, setLimit] = useState(10)
    const loadData = () => {
        store.getList({ page, limit })
    }
    useEffect(() => {
        loadData()
    }, [])

    const [columnDefs, setColumnDefs] = useState<ColDef[]>([
        {
            field: "isDeleted",
            headerName: 'del', width: 100,
        },
        { field: "code", headerName: 'BC Sts', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Booking Date' },
        { field: "airlineName", headerName: 'Job' },
        { field: "airlineName", headerName: 'Shipment' },
        { field: "airlineName", headerName: 'Volume' },
        { field: "airlineName", headerName: 'Customer Name' },
        { field: "airlineName", headerName: 'Receipt Place' },
        { field: "airlineName", headerName: 'Delivery Place' },
        { field: "airlineName", headerName: 'Approval Date' },
        { field: "airlineName", headerName: 'MKT Name' },
        { field: "createdAt", headerName: 'Entry Date', valueFormatter: p => dateFormat(p.value) },
        { field: "airlineName", headerName: 'Created By' },
        { field: "airlineName", headerName: 'Shipment No' },
        { field: "airlineName", headerName: 'Modified Date' },
        { field: "airlineName", headerName: 'Modified By' },
        { field: "airlineName", headerName: 'Approved By' },
        { field: "airlineName", headerName: 'Ref SI Shipper' },
        { field: "airlineName", headerName: 'Approval Credit' },
    ])
    const [bookingConfirmationColumn, setBookingConfirmationColumn] = useState<ColDef[]>([
        { field: "airlineCode", headerName: 'Booking No' },
        { field: "airlineName", headerName: 'Booking Date' },
        { field: "airlineName", headerName: 'Customer Name' },
        { field: "airlineName", headerName: 'PIC' },
        { field: "airlineName", headerName: 'Receipt Place' },
        { field: "airlineName", headerName: 'Delivery Place' },
    ])

    const [selectedData, setSelectedData] = useState<Data>()
    const [modalType, setModalType] = useState('')
    const closeModal = () => {
        setModalType('')
    }

    const handleSaveModal = (data: any) => {
        if (modalType === 'edit') {
            store.update(data)
        } else {
            store.create(data)
        }
        closeModal()
        setSelectedData(new Data())
    }
    const handleDelete = () => {
        if (selectedData?.id) {
            store.delete(selectedData.id)
            closeModal()
            setSelectedData(new Data())
        }
    }
    useEffect(() => {
        if (modalType === 'create') {
            setSelectedData(new Data())
        }
    }, [modalType])

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="mb-2 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Booking Confirmation</h1>
            </div>
            <div>
                <Table
                    loading={loading}
                    rowData={dataStore}
                    columnDefs={columnDefs}
                    setModalType={setModalType}
                    reload={loadData}
                    setRowSelection={setSelectedData}
                    additionalButton={
                        <>
                            <Button variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                <FaCheck className="mr-2 h-4 w-4" /> Approval
                            </Button>
                            <Button variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                <MdBlock className="mr-2 h-4 w-4" /> Un-Approval
                            </Button>
                            <Dialog>
                                <DialogTrigger>
                                    <Button variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                        <FaRegCopy className="mr-2 h-4 w-4" /> Copy BC
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className='min-w-[60vw]'>
                                    <div className="mb-2 flex items-center justify-between">
                                        <h1 className="text-2xl font-bold">List Customer</h1>
                                    </div>
                                    <div className="grid gap-y-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="initial-company" className="text-right">
                                                Job Type
                                            </Label>
                                            <Select>
                                                <SelectTrigger className="w-[180px]">
                                                    <SelectValue placeholder="User Type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="light">Sea Export</SelectItem>
                                                    <SelectItem value="light">Sea Import</SelectItem>
                                                    <SelectItem value="light">Air Export</SelectItem>
                                                    <SelectItem value="light">Air Import</SelectItem>
                                                    <SelectItem value="light">PPJK Sea Export</SelectItem>
                                                    <SelectItem value="light">PPJK Sea Import</SelectItem>
                                                    <SelectItem value="light">PPJK Air Export</SelectItem>
                                                    <SelectItem value="light">Domestic</SelectItem>
                                                    <SelectItem value="light">Trucking</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Booking Confirmation No.
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="continent_code" disabled />
                                                <Dialog>
                                                    <DialogTrigger>
                                                        <Button variant={'outline'}>:</Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <div className="mb-2 flex items-center justify-between">
                                                            <h1 className="text-2xl font-bold">List Booking Confirmation</h1>
                                                        </div>
                                                        <Table
                                                            columnDefs={bookingConfirmationColumn}
                                                            dataOnly
                                                        />
                                                    </DialogContent>
                                                </Dialog>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Booking Date
                                            </Label>
                                            <Input id="continent_code" className='col-span-3' disabled />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Customer Name
                                            </Label>
                                            <Input id="continent_code" className='col-span-3' disabled />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                PIC Name
                                            </Label>
                                            <Input id="continent_code" className='col-span-3' disabled />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Receipt Place
                                            </Label>
                                            <Input id="continent_code" className='col-span-3' disabled />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Delivery Place
                                            </Label>
                                            <Input id="continent_code" className='col-span-3' disabled />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="int-name" className="flex gap-x-2 items-center justify-end">
                                            Copy All Data
                                            <TooltipProvider>
                                                <Tooltip>
                                                    <TooltipTrigger>
                                                        <BsFillQuestionCircleFill />
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p className='w-64 text-center'>If you choose Yes. then ALL data will be copied including Cargo and Profit Loss</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </Label>
                                        <RadioGroup defaultValue="option-one" className="col-span-3 flex gap-x-4 gap-y-3">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">Yes</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">No</Label>
                                            </div>
                                        </RadioGroup>
                                    </div>

                                    <div className="flex justify-end gap-x-2">
                                        <Button type="submit" variant={'outline'}>
                                            Ok
                                        </Button>
                                        <Button type="submit" variant={'outline'}>
                                            Cancel
                                        </Button>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </>
                    }
                />
            </div>
            <ModalCreate
                open={modalType === 'create' || (modalType === 'edit' && selectedData?.airlineName != null && 'airlineName' in selectedData)}
                close={closeModal}
                save={handleSaveModal}
                data={selectedData}
            />
            <ModalConfirmation open={modalType === 'delete' && selectedData?.airlineName != null && 'id' in selectedData} close={closeModal} save={handleDelete} />
            <ModalNotification
                open={(modalType === 'delete' || modalType === 'edit') && selectedData?.airlineName == null}
                close={closeModal} save={handleDelete}
            />
        </div>
    )
}
