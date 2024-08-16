/* eslint-disable react/no-unescaped-entities */
'use client'
import { useState } from "react"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

import TitleContainer from "@/components/layouts/TitledContainer"
import ModalSubHeader from "@/components/widget/modal/subHeader"

import { Data } from "@/stores/master/airlines/model"
import { Button } from "@/components/ui/button"
import { IoMdPrint } from "react-icons/io"
import { MdClose, MdExpandCircleDown, MdWarning } from "react-icons/md"
import { CalendarIcon, CheckIcon, FileIcon } from "@radix-ui/react-icons"
import { FaAngleLeft, FaAngleRight, FaAnglesLeft, FaAnglesRight } from "react-icons/fa6"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import ModalTable from "@/components/widget/modal/modalTable"
import { ColDef } from "ag-grid-community"
import { Checkbox } from "@/components/ui/checkbox"
import Table from "@/components/layouts/table"
import Modal from "@/components/widget/modal/modal"

export default function DetailShipmentOrder() {
    const [mutatedData, setMutatedData] = useState(new Data())
    const find = () => {
        console.log(mutatedData)
    }

    const [openAgentModal, setOpenAgentModal] = useState(false)
    const [SsLineModal, setSsLineModal] = useState(false)
    const [emklModal, setemklModal] = useState(false)
    const [depoModal, setdepoModal] = useState(false)
    const [transporterModal, settransporterModal] = useState(false)
    const [blModal, setblModal] = useState(false)
    const [agentModal, setagentModal] = useState(false)
    const [consigneeModal, setconsigneeModal] = useState(false)
    const [npartyModal, setnpartyModal] = useState(false)
    const [shipperModal, setshipperModal] = useState(false)
    const [openPlaceOfReceiptModal, setOpenPlaceOfReceiptModal] = useState(false)
    const [containerInfoModal, setcontainerInfoModal] = useState(false)
    const [invalidBLModal, setinvalidBLModal] = useState(false)
    const [placeOfReceiptColumn, setPlaceOfReceiptColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Name' },
        { field: "airlineName", headerName: 'Int' },
    ])
    const [openPlaceOfDeliveryModal, setOpenPlaceOfDeliveryModal] = useState(false)
    const [placeOfDeliveryColumn, setPlaceOfDeliveryColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Name' },
        { field: "airlineName", headerName: 'Int' },
    ])
    const [openPortOfDischargeModal, setOpenPortOfDischargeModal] = useState(false)
    const [portOfDischargeColumn, setPortOfDischargeColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Name' },
    ])
    const [openPortOfLoadingModal, setOpenPortOfLoadingModal] = useState(false)
    const [portOfLoadingColumn, setPortOfLoadingColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Name' },
    ])
    const close = () => setOpenAgentModal(false)
    const [agentColumn, setAgentColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Id', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Name' },
        { field: "airlineName", headerName: 'Address' },
    ])
    const [shipperColumn, setShipperColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Name' },
        { field: "airlineName", headerName: 'Address' },
    ])
    const [bcColumn, setBcColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Booking No', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Booking Date', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Customer Name' },
        { field: "airlineName", headerName: 'PIC' },
        { field: "airlineName", headerName: 'Receipt Place' },
        { field: "airlineName", headerName: 'Delivery Place' },
    ])
    const [containerColumn, setContainerColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Container No', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Size / Type', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Status' },
        { field: "airlineName", headerName: 'Vessel' },
        { field: "airlineName", headerName: 'Port' },
        { field: "airlineName", headerName: 'Airport' },
        { field: "airlineName", headerName: 'Current Loc' },
        { field: "airlineName", headerName: 'Description' },
    ])
    const [transporterColumn, setTransporterColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Type', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Quantity', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Remarks' },
    ])
    const [ssLineColumn, setSsLineColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Name' },
        { field: "airlineName", headerName: 'City' },
    ])
    const [blColumn, setblColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'BLNo', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'BLFormCode' },
        { field: "airlineName", headerName: 'BLFormName' },
    ])
    const [shipperShippingColumn, setshipperShippingColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Int Code' },
        { field: "airlineName", headerName: 'Name' },
    ])
    const [containerShipmentOrderColumn, setcontainerShipmentOrderColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Container No.', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Seal No' },
        { field: "airlineName", headerName: 'Size' },
        { field: "airlineName", headerName: 'Type' },
        { field: "airlineName", headerName: 'Gross Weight' },
        { field: "airlineName", headerName: 'Net Weight' },
        { field: "airlineName", headerName: 'CBM' },
        { field: "airlineName", headerName: 'Commodity' },
        { field: "airlineName", headerName: 'No of Pieces' },
        { field: "airlineName", headerName: 'Packaging' },
        { field: "airlineName", headerName: 'Part Of' },
        { field: "airlineName", headerName: 'Option' },
    ])

    return (
        <div className="p-4">
            <TitleContainer title="Shipment Order - Sea Export">
                <div className="flex gap-x-2 pb-1 border-b w-full justify-between">
                    <div>
                        <ModalSubHeader
                            save={find}
                            close={find}
                            customButton={
                                <>
                                    <Button onClick={() => setinvalidBLModal(true)} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                        <IoMdPrint className="mr-2 h-4 w-4" />Print BL
                                    </Button>
                                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                        <IoMdPrint className="mr-2 h-4 w-4" />Print SI
                                    </Button>
                                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                        <IoMdPrint className="mr-2 h-4 w-4" />Print SA
                                    </Button>
                                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                        <IoMdPrint className="mr-2 h-4 w-4" />Print DO
                                    </Button>
                                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                        <IoMdPrint className="mr-2 h-4 w-4" />Print TLX
                                    </Button>
                                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                        <MdClose className="mr-2 h-4 w-4" />Close Job
                                    </Button>
                                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                        <CheckIcon className="mr-2 h-4 w-4" />Approval Credit
                                    </Button>
                                </>
                            }
                        />
                    </div>

                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                        <FileIcon className="mr-2 h-4 w-4" />Update As New Sub Order
                    </Button>
                </div>
                <div className="flex gap-x-2 pb-1 border-b w-full justify-end items-center">
                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                        <FaAnglesLeft className="mr-2 h-4 w-4" />First
                    </Button>
                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                        <FaAngleLeft className="mr-2 h-4 w-4" />Previous
                    </Button>
                    <Input
                        id="int-name"
                        className="w-12 text-xs h-6"
                        value={mutatedData.airlineCode}
                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                    />
                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                        <FaAngleRight className="mr-2 h-4 w-4" />Next
                    </Button>
                    <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                        <FaAnglesRight className="mr-2 h-4 w-4" />Last
                    </Button>
                </div>

                <div className="grid gap-y-2 w-10/12">
                    <TitleContainer title="Shipment Order">
                        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                            <div className="grid gap-y-2 row-span-2">
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Shipment Order Number
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Total sub Shipment order
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Ref. Sl From Shipper
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="date-si-from-shipper">Date SI From Shipper</Label>
                                    <div className="relative col-span-3">
                                        <Input id="date-si-from-shipper" placeholder="07/14/2024" />
                                        <CalendarIcon className="absolute right-2 top-2 h-4 w-4 text-muted-foreground" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="goods-received-at-origin">Goods Received at Origin</Label>
                                    <div className="relative col-span-3">
                                        <Input id="goods-received-at-origin" placeholder="07/14/2024" />
                                        <CalendarIcon className="absolute right-2 top-2 h-4 w-4 text-muted-foreground" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="booking-confirmation-no">Booking Confirmation No.</Label>
                                    <div className="flex items-center space-x-2 col-span-3">
                                        <Input id="booking-confirmation-no" placeholder="BK/10/001675" className="bg-gray-200" readOnly />
                                        <ModalTable
                                            title="List Booking Confirmation"
                                            trigger={':'}
                                            open={openAgentModal}
                                            columnDefs={bcColumn}
                                            loading={false}
                                            dataOnly
                                            onOpenChange={setOpenAgentModal}
                                            select={find}
                                            close={close}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="principle-by">Principle By</Label>
                                    <Select>
                                        <SelectTrigger id="principle-by" className="col-span-3">
                                            <SelectValue placeholder="1 - JLS" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">1 - JLS</SelectItem>
                                            <SelectItem value="2">2 - ABC</SelectItem>
                                            <SelectItem value="3">3 - XYZ</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 gap-x-2">
                                <TitleContainer title="Load Status">
                                    <RadioGroup defaultValue="option-one" className="col-span-3 grid gap-y-3">
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-one" id="option-one" />
                                            <Label htmlFor="option-one">FCL</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-two" id="option-two" />
                                            <Label htmlFor="option-two">LCL</Label>
                                        </div>
                                    </RadioGroup>
                                </TitleContainer>
                                <div className="col-span-2">
                                    <TitleContainer title="Type of Service">
                                        <RadioGroup defaultValue="option-one" className="col-span-3 grid grid-rows-3 gap-x-4 gap-y-3">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">FCL/FCL-CY/CY</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">LCL/FCL-CFS/CY</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">LCL/LCL-CFS/CFS (Groupage)</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">FCL/LCL-CY/CFS</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">LCL/LCL-CFS/CFS</Label>
                                            </div>
                                        </RadioGroup>
                                    </TitleContainer>
                                </div>
                                <TitleContainer title="Container Status">
                                    <RadioGroup defaultValue="option-one" className="col-span-3 grid gap-y-3">
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-one" id="option-one" />
                                            <Label htmlFor="option-one">Groupage</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-two" id="option-two" />
                                            <Label htmlFor="option-two">Part Of</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-two" id="option-two" />
                                            <Label htmlFor="option-two">None</Label>
                                        </div>
                                    </RadioGroup>
                                </TitleContainer>
                            </div>

                            <div className="grid grid-cols-8 gap-x-2">
                                <div className="col-start-2 col-span-7">
                                    <TitleContainer title="Job Type">
                                        <RadioGroup defaultValue="option-one" className="flex gap-x-4 gap-y-3">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">LCL Console</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">LCL Co-Load</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">LCL Submarine</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">FCL</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">Other Service</Label>
                                            </div>
                                        </RadioGroup>
                                    </TitleContainer>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-x-4">
                            <TitleContainer title="Shipment Status">
                                <RadioGroup defaultValue="option-one" className="flex gap-x-4 gap-y-3">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-one" id="option-one" />
                                        <Label htmlFor="option-one">Freehand</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-two" id="option-two" />
                                        <Label htmlFor="option-two">Nominate</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-two" id="option-two" />
                                        <Label htmlFor="option-two">Corporate</Label>
                                    </div>
                                </RadioGroup>
                            </TitleContainer>
                            <TitleContainer title="Marketing Section">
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
                            </TitleContainer>
                            <TitleContainer title="Job Category">
                                <RadioGroup defaultValue="option-one" className="flex gap-x-4 gap-y-3">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-one" id="option-one" />
                                        <Label htmlFor="option-one">Forwarding</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-two" id="option-two" />
                                        <Label htmlFor="option-two">NVOCC</Label>
                                    </div>
                                </RadioGroup>
                            </TitleContainer>
                        </div>

                        <Tabs defaultValue="agent" className='border w-3/4'>
                            <TabsList>
                                <TabsTrigger value="agent">Agent</TabsTrigger>
                                <TabsTrigger value="delivery">Delivery</TabsTrigger>
                                <TabsTrigger value="transhipment">Transhipment</TabsTrigger>
                                <TabsTrigger value="shipper">Shipper</TabsTrigger>
                                <TabsTrigger value="consignee">Consignee</TabsTrigger>
                                <TabsTrigger value="nparty">N' Party</TabsTrigger>
                                <TabsTrigger value="bookingParty">Booking Party</TabsTrigger>
                            </TabsList>
                            <TabsContent value="agent">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Agent"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={agentColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="delivery">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Delivery"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={agentColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="transhipment">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Delivery"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={agentColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="shipper">
                                <div className="p-4 space-y-4">
                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Shipper"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={shipperColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Bill to
                                        </label>
                                        <div className="col-span-3">
                                            <div className="flex items-center gap-x-2">
                                                <Input id="code" className="w-20" />
                                                <ModalTable
                                                    title="List Billto"
                                                    trigger={':'}
                                                    open={openAgentModal}
                                                    columnDefs={shipperColumn}
                                                    loading={false}
                                                    dataOnly
                                                    onOpenChange={setOpenAgentModal}
                                                    select={find}
                                                    close={close}
                                                />
                                                <Input id="name" className="flex-1" />
                                            </div>
                                            <a href="#" className="text-xs">Remove Billto</a>
                                        </div>
                                    </div>
                                    <TitleContainer title="Credit Info - Shipper">
                                        <div className="p-2 grid grid-cols-2 gap-x-2">
                                            <div className="grid gap-y-2">
                                                <div className="grid grid-cols-4 gap-2">
                                                    <Label htmlFor="booking-confirmation-no">Credit Term: (In Days).</Label>
                                                    <Input id="booking-confirmation-no" className="bg-gray-200  col-span-3" readOnly />
                                                </div>
                                                <div className="grid grid-cols-4 gap-2">
                                                    <Label htmlFor="booking-confirmation-no">Credit Term: (In IDR)</Label>
                                                    <Input id="booking-confirmation-no" className="bg-gray-200  col-span-3" readOnly />
                                                </div>
                                                <div className="grid grid-cols-4 gap-2">
                                                    <Label htmlFor="booking-confirmation-no">Credit Term: (In USD)</Label>
                                                    <Input id="booking-confirmation-no" className="bg-gray-200  col-span-3" readOnly />
                                                </div>
                                                <div className="grid grid-cols-4 gap-2">
                                                    <Label htmlFor="booking-confirmation-no">Approval Credit:</Label>
                                                    <p className="font-bold">NO</p>
                                                </div>
                                            </div>
                                            <div className="grid gap-y-2">
                                                <div className="grid grid-cols-4 gap-2">
                                                    <Label htmlFor="booking-confirmation-no">Outstanding Invoice In IDR:</Label>
                                                    <Input id="booking-confirmation-no" className="bg-gray-200  col-span-3" readOnly />
                                                </div>
                                                <div className="grid grid-cols-4 gap-2">
                                                    <Label htmlFor="booking-confirmation-no">Outstanding Invoice In USD:</Label>
                                                    <Input id="booking-confirmation-no" className="bg-gray-200  col-span-3" readOnly />
                                                </div>
                                                <div className="grid grid-cols-4 gap-2">
                                                    <Label htmlFor="booking-confirmation-no">Freight Amount In IDR:</Label>
                                                    <Input id="booking-confirmation-no" className="bg-gray-200  col-span-3" readOnly />
                                                </div>
                                                <div className="grid grid-cols-4 gap-2">
                                                    <Label htmlFor="booking-confirmation-no">Freight Amount In USD:</Label>
                                                    <Input id="booking-confirmation-no" className="bg-gray-200  col-span-3" readOnly />
                                                </div>
                                            </div>
                                        </div>
                                    </TitleContainer>
                                </div>
                            </TabsContent>
                            <TabsContent value="consignee">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Consignee"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={shipperColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="nparty">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Consignee"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={shipperColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="bookingParty">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Consignee"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={shipperColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>

                        <Tabs defaultValue="container" className='border'>
                            <TabsList>
                                <TabsTrigger value="vessel">Vessel</TabsTrigger>
                                <TabsTrigger value="container">Container</TabsTrigger>
                                <TabsTrigger value="freight">Freight</TabsTrigger>
                                <TabsTrigger value="transporter">Transporter</TabsTrigger>
                                <TabsTrigger value="description">Description</TabsTrigger>
                            </TabsList>
                            <TabsContent value="vessel">
                                <div className="p-4">
                                    <div className="grid grid-cols-2 gap-x-4">
                                        <div className="grid gap-y-2">
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    Place of Receipt
                                                </label>
                                                <div className="flex col-span-3 items-center gap-x-2">
                                                    <Input id="code" className="w-20" />
                                                    <ModalTable
                                                        title="List City"
                                                        trigger={':'}
                                                        open={openPlaceOfReceiptModal}
                                                        columnDefs={placeOfReceiptColumn}
                                                        loading={false}
                                                        dataOnly
                                                        onOpenChange={setOpenPlaceOfReceiptModal}
                                                        select={find}
                                                        close={close}
                                                    />
                                                    <Input id="name" className="flex-1" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    Port of Discharge
                                                </label>
                                                <div className="flex col-span-3 items-center gap-x-2">
                                                    <Input id="code" className="w-20" />
                                                    <ModalTable
                                                        title="List Port"
                                                        trigger={':'}
                                                        open={openPortOfDischargeModal}
                                                        columnDefs={portOfDischargeColumn}
                                                        loading={false}
                                                        dataOnly
                                                        onOpenChange={setOpenPortOfDischargeModal}
                                                        select={find}
                                                        close={close}
                                                    />
                                                    <Input id="name" className="flex-1" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    ETD
                                                </label>
                                                <div className="relative col-span-3">
                                                    <Input id="goods-received-at-origin" placeholder="07/14/2024" />
                                                    <CalendarIcon className="absolute right-2 top-2 h-4 w-4 text-muted-foreground" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    ATD (Actual )
                                                </label>
                                                <Input id="goods-received-at-origin" disabled className="disabled" />
                                            </div>
                                        </div>

                                        <div className="grid gap-y-2">
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    Port of Loading
                                                </label>
                                                <div className="flex col-span-3 items-center gap-x-2">
                                                    <Input id="code" className="w-20" />
                                                    <ModalTable
                                                        title="List Port"
                                                        trigger={':'}
                                                        open={openPortOfLoadingModal}
                                                        columnDefs={portOfLoadingColumn}
                                                        loading={false}
                                                        dataOnly
                                                        onOpenChange={setOpenPortOfLoadingModal}
                                                        select={find}
                                                        close={close}
                                                    />
                                                    <Input id="name" className="flex-1" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    Place of Delivery
                                                </label>
                                                <div className="flex col-span-3 items-center gap-x-2">
                                                    <Input id="code" className="w-20" />
                                                    <ModalTable
                                                        title="List City"
                                                        trigger={':'}
                                                        open={openPlaceOfDeliveryModal}
                                                        columnDefs={placeOfDeliveryColumn}
                                                        loading={false}
                                                        dataOnly
                                                        onOpenChange={setOpenPlaceOfDeliveryModal}
                                                        select={find}
                                                        close={close}
                                                    />
                                                    <Input id="name" className="flex-1" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    ETA
                                                </label>
                                                <div className="relative col-span-3">
                                                    <Input id="goods-received-at-origin" placeholder="07/14/2024" />
                                                    <CalendarIcon className="absolute right-2 top-2 h-4 w-4 text-muted-foreground" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    ATA ( Actual )
                                                </label>
                                                <Input id="goods-received-at-origin" disabled className="disabled" />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <a href="#" className="text-xs">Add New Vessel</a>
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th className="py-1 border px-2">NO</th>
                                                    <th className="py-1 border px-2">Vessel</th>
                                                    <th className="py-1 border px-2">Type</th>
                                                    <th className="py-1 border px-2">Voyage</th>
                                                    <th className="py-1 border px-2">ETD</th>
                                                    <th className="py-1 border px-2">City</th>
                                                    <th className="py-1 border px-2">Option</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                <tr>
                                                    <td className="py-1 border px-2">1</td>
                                                    <td className="py-1 border px-2">
                                                        <div className="flex items-center gap-x-2">
                                                            <Input id="code" />
                                                            <ModalTable
                                                                title="List Agent"
                                                                trigger={':'}
                                                                open={openAgentModal}
                                                                columnDefs={agentColumn}
                                                                loading={false}
                                                                dataOnly
                                                                onOpenChange={setOpenAgentModal}
                                                                select={find}
                                                                close={close}
                                                            />
                                                        </div>
                                                    </td>
                                                    <td className="py-1 border px-2">
                                                        <Select>
                                                            <SelectTrigger className="w-[180px]">
                                                                <SelectValue placeholder="Type" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectItem value="light">Feeder</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </td>
                                                    <td className="py-1 border px-2">
                                                        <Input id="code" />
                                                    </td>
                                                    <td className="py-1 border px-2">
                                                        <div className="relative col-span-3">
                                                            <Input id="goods-received-at-origin" placeholder="07/14/2024" />
                                                            <CalendarIcon className="absolute right-2 top-2 h-4 w-4 text-muted-foreground" />
                                                        </div>
                                                    </td>
                                                    <td className="py-1 border px-2">
                                                        <div className="flex col-span-3 items-center gap-x-2">
                                                            <Input id="code" className="w-20" />
                                                            <ModalTable
                                                                title="List Agent"
                                                                trigger={':'}
                                                                open={openAgentModal}
                                                                columnDefs={agentColumn}
                                                                loading={false}
                                                                dataOnly
                                                                onOpenChange={setOpenAgentModal}
                                                                select={find}
                                                                close={close}
                                                            />
                                                            <Input id="name" className="flex-1" />
                                                        </div>
                                                    </td>
                                                    <td className="py-1 border px-2">
                                                        <a href="#">Save</a>
                                                        <a href="#">Delete</a>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="container">
                                <div className="p-4 space-y-4">
                                    <TitleContainer title="Total Container">
                                        <div className="flex gap-x-4">
                                            <div className="flex gap-x-2">
                                                <p>20'</p>
                                                <Input id="code" className="w-20" />
                                            </div>
                                            <div className="flex gap-x-2">
                                                <p>40'</p>
                                                <Input id="code" className="w-20" />
                                            </div>
                                            <div className="flex gap-x-2">
                                                <p>45'</p>
                                                <Input id="code" className="w-20" />
                                            </div>
                                            <div className="flex gap-x-2">
                                                <p>All</p>
                                                <Input id="code" className="w-20" />
                                            </div>
                                        </div>
                                    </TitleContainer>

                                    <Table
                                        columnDefs={containerShipmentOrderColumn}
                                        loading={false}
                                        dataOnly
                                    />

                                    <div className="bg-green-100 p-2 pr-12 space-y-2">
                                        <div className="flex gap-x-2 justify-between">
                                            <div>
                                                <Label htmlFor="principle-by">Size</Label>
                                                <Select>
                                                    <SelectTrigger id="principle-by" className="bg-white">
                                                        <SelectValue placeholder="20" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="1">20</SelectItem>
                                                        <SelectItem value="2">40</SelectItem>
                                                        <SelectItem value="3">45</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">Type</Label>
                                                <Select>
                                                    <SelectTrigger id="principle-by" className="bg-white">
                                                        <SelectValue placeholder="GN (General Purpose)" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="1">GN (General Purpose)</SelectItem>
                                                        <SelectItem value="2">40</SelectItem>
                                                        <SelectItem value="3">45</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">Container No</Label>
                                                <Input id="code" className="w-20 bg-white" />
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">Seal No</Label>
                                                <Input id="code" className="w-20 bg-white" />
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">Gross Weight</Label>
                                                <Input id="code" className="w-20 bg-white" />
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">Net Weight</Label>
                                                <Input id="code" className="w-20 bg-white" />
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">CBM</Label>
                                                <Input id="code" className="w-20 bg-white" />
                                            </div>
                                        </div>
                                        <div className="flex gap-x-2 justify-between">
                                            <div>
                                                <Label htmlFor="principle-by">Commodity</Label>
                                                <Textarea
                                                    id="address"
                                                    className="h-24 bg-white"
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">No of Pieces</Label>
                                                <Input id="code" className="w-20 bg-white" />
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">Packaging</Label>
                                                <Select>
                                                    <SelectTrigger id="principle-by" className="bg-white">
                                                        <SelectValue placeholder="GPL (General Purpose)" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="1">GPL (General Packaging)</SelectItem>
                                                        <SelectItem value="2">40</SelectItem>
                                                        <SelectItem value="3">45</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div>
                                                <Label htmlFor="principle-by">Part Of</Label>
                                                <Select>
                                                    <SelectTrigger id="principle-by" className="bg-white">
                                                        <SelectValue placeholder="No" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="1">NO</SelectItem>
                                                        <SelectItem value="2">40</SelectItem>
                                                        <SelectItem value="3">45</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="flex gap-x-2 items-center">
                                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                    Submit
                                                </Button>
                                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                    Cancel
                                                </Button>
                                            </div>
                                            <div className="flex items-center">
                                                <a href="#">Upload</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value='freight'>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-2 p-2">
                                    <TitleContainer title="Status per OB/L">
                                        <RadioGroup defaultValue="option-one" className="grid gap-y-3">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">Prepaid</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">Collect</Label>
                                            </div>
                                        </RadioGroup>

                                        <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                            <label htmlFor="name" className="text-sm font-medium">
                                                Freight Collect at
                                            </label>
                                            <div className="flex col-span-3 items-center gap-x-2">
                                                <Input id="code" className="w-20" />
                                                <ModalTable
                                                    title="List Agent"
                                                    trigger={':'}
                                                    open={openAgentModal}
                                                    columnDefs={agentColumn}
                                                    loading={false}
                                                    dataOnly
                                                    onOpenChange={setOpenAgentModal}
                                                    select={find}
                                                    close={close}
                                                />
                                                <Input id="name" className="flex-1" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                            <label htmlFor="name" className="text-sm font-medium">
                                                Payable By
                                            </label>
                                            <div className="flex col-span-3 items-center gap-x-2">
                                                <Input id="code" className="w-20" />
                                                <ModalTable
                                                    title="List Agent"
                                                    trigger={':'}
                                                    open={openAgentModal}
                                                    columnDefs={agentColumn}
                                                    loading={false}
                                                    dataOnly
                                                    onOpenChange={setOpenAgentModal}
                                                    select={find}
                                                    close={close}
                                                />
                                                <Input id="name" className="flex-1" />
                                            </div>
                                        </div>
                                    </TitleContainer>

                                    <TitleContainer title="Freight HB/L">
                                        <RadioGroup defaultValue="option-one" className="grid gap-y-3">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">Prepaid</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">Collect</Label>
                                            </div>
                                        </RadioGroup>

                                        <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                            <label htmlFor="name" className="text-sm font-medium">
                                                Freight Collect at
                                            </label>
                                            <div className="flex col-span-3 items-center gap-x-2">
                                                <Input id="code" className="w-20" />
                                                <ModalTable
                                                    title="List Agent"
                                                    trigger={':'}
                                                    open={openAgentModal}
                                                    columnDefs={agentColumn}
                                                    loading={false}
                                                    dataOnly
                                                    onOpenChange={setOpenAgentModal}
                                                    select={find}
                                                    close={close}
                                                />
                                                <Input id="name" className="flex-1" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                            <label htmlFor="name" className="text-sm font-medium">
                                                Payable By
                                            </label>
                                            <div className="flex col-span-3 items-center gap-x-2">
                                                <Input id="code" className="w-20" />
                                                <ModalTable
                                                    title="List Agent"
                                                    trigger={':'}
                                                    open={openAgentModal}
                                                    columnDefs={agentColumn}
                                                    loading={false}
                                                    dataOnly
                                                    onOpenChange={setOpenAgentModal}
                                                    select={find}
                                                    close={close}
                                                />
                                                <Input id="name" className="flex-1" />
                                            </div>
                                        </div>
                                    </TitleContainer>

                                    <div className="grid grid-cols-4 gap-x-2 p-2 border">
                                        <Label htmlFor="int-name">
                                            Currency
                                        </Label>
                                        <Select>
                                            <SelectTrigger className="w-[180px]">
                                                <SelectValue placeholder="Currency" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="light">USD</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Handling Information :
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value='transporter'>
                                <div className="grid grid-cols-3 gap-x-4 gap-y-2 p-2">
                                    <div className="flex flex-col justify-between">
                                        <div className="grid gap-2">
                                            <Label htmlFor="principle-by">Type</Label>
                                            <Select>
                                                <SelectTrigger id="principle-by" className="col-span-3">
                                                    <SelectValue placeholder="Please Select" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="1">PICKUP/GRANDMAX</SelectItem>
                                                    <SelectItem value="2">CONTAINER</SelectItem>
                                                    <SelectItem value="3">LCL</SelectItem>
                                                    <SelectItem value="3">Fuso</SelectItem>
                                                    <SelectItem value="3">TRONTON</SelectItem>
                                                    <SelectItem value="3">WINGBOX</SelectItem>
                                                    <SelectItem value="3">TRAILER</SelectItem>
                                                    <SelectItem value="3">CDDL</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="principle-by">Quantity</Label>
                                            <Input
                                                id="int-name"
                                                className="col-span-3"
                                                value={mutatedData.airlineCode}
                                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                            />
                                        </div>

                                        <div className="flex justify-center gap-x-4">
                                            <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                Submit
                                            </Button>
                                            <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                                Delete
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Remarks
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>

                                    <Table
                                        loading={false}
                                        columnDefs={transporterColumn}
                                        dataOnly
                                    />
                                </div>
                            </TabsContent>
                            <TabsContent value='description'>
                                <div className="p-2">
                                    <div className="flex justify-between">
                                        <p>Mark & Number</p>
                                        <p>Number & Type Packages</p>
                                        <p>Description of Goods</p>
                                        <p>Gross Weight</p>
                                        <p>Measurement</p>
                                    </div>
                                    <Textarea
                                        id="address"
                                        className="col-span-3 h-24 bg-green-100"
                                    />
                                </div>
                            </TabsContent>
                        </Tabs>

                        <div className="grid grid-cols-4 gap-x-2">
                            <Label htmlFor="int-name">
                                Ocean/Mst. B/L Nr.
                            </Label>
                            <Input
                                id="int-name"
                                className="col-span-3"
                                value={mutatedData.airlineCode}
                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-x-2">
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name">
                                    Volume B/L
                                </Label>
                                <Input
                                    id="int-name"
                                    className="col-span-3"
                                    value={mutatedData.airlineCode}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name">
                                    Volume Invoice
                                </Label>
                                <Input
                                    id="int-name"
                                    className="col-span-3"
                                    value={mutatedData.airlineCode}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center mb-4">
                            <label htmlFor="name" className="text-sm font-medium">
                                SSLine Name
                            </label>
                            <div className="flex col-span-3 items-center gap-x-2">
                                <Input id="code" className="w-20" />
                                <ModalTable
                                    title="List SSLine"
                                    trigger={':'}
                                    open={SsLineModal}
                                    onOpenChange={setSsLineModal}
                                    columnDefs={ssLineColumn}
                                    loading={false}
                                    dataOnly
                                />
                                <Input id="name" className="flex-1" />
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center mb-4">
                            <label htmlFor="name" className="text-sm font-medium">
                                EMKL Name
                            </label>
                            <div className="flex col-span-3 items-center gap-x-2">
                                <Input id="code" className="w-20" />
                                <ModalTable
                                    title="List EMKL"
                                    trigger={':'}
                                    open={emklModal}
                                    onOpenChange={setemklModal}
                                    columnDefs={ssLineColumn}
                                    loading={false}
                                    dataOnly
                                />
                                <Input id="name" className="flex-1" />
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center mb-4">
                            <label htmlFor="name" className="text-sm font-medium">
                                Depo Name
                            </label>
                            <div className="flex col-span-3 items-center gap-x-2">
                                <Input id="code" className="w-20" />
                                <ModalTable
                                    title="List Depo"
                                    trigger={':'}
                                    open={depoModal}
                                    onOpenChange={setdepoModal}
                                    columnDefs={ssLineColumn}
                                    loading={false}
                                    dataOnly
                                />
                                <Input id="name" className="flex-1" />
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center mb-4">
                            <label htmlFor="name" className="text-sm font-medium">
                                Transporter Name
                            </label>
                            <div className="flex col-span-3 items-center gap-x-2">
                                <Input id="code" className="w-20" />
                                <ModalTable
                                    title="List Transporter"
                                    trigger={':'}
                                    open={transporterModal}
                                    onOpenChange={settransporterModal}
                                    columnDefs={ssLineColumn}
                                    loading={false}
                                    dataOnly
                                />
                                <Input id="name" className="flex-1" />
                            </div>
                        </div>
                    </TitleContainer>

                    <TitleContainer title="Bill Of Ladding">
                        <section className="grid grid-cols-12 gap-x-2">
                            <div className="col-span-9 grid gap-y-2">
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Shipment Order Number
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="date-si-from-shipper">Place Date Of Issue</Label>
                                    <div className="relative col-span-3">
                                        <Input id="date-si-from-shipper" placeholder="07/14/2024" />
                                        <CalendarIcon className="absolute right-2 top-2 h-4 w-4 text-muted-foreground" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="date-si-from-shipper">No Of B(s)/L</Label>
                                    <RadioGroup defaultValue="option-one" className="flex gap-x-4 gap-y-3 col-span-3">
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-one" id="option-one" />
                                            <Label htmlFor="option-one">None</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-two" id="option-two" />
                                            <Label htmlFor="option-two">3 (Three)</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-two" id="option-two" />
                                            <Label htmlFor="option-two">Seawaybill</Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="date-si-from-shipper">BL Form</Label>
                                    <div className="flex col-span-3 items-center gap-x-2">
                                        <Input id="code" className="w-20" />
                                        <ModalTable
                                            title="List BL"
                                            trigger={':'}
                                            open={blModal}
                                            columnDefs={blColumn}
                                            loading={false}
                                            dataOnly
                                            onOpenChange={setblModal}
                                            select={find}
                                            close={close}
                                        />
                                        <Input id="name" className="w-full" />
                                    </div>
                                </div>
                            </div>

                            <div className="col-start-11 col-span-2">
                                <TitleContainer title="Print Status">
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            Print Draft
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            Print Fixed
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                </TitleContainer>
                            </div>
                        </section>

                        <Tabs defaultValue="agent" className='border w-3/4'>
                            <TabsList>
                                <TabsTrigger value="agent">Agent</TabsTrigger>
                                <TabsTrigger value="shipper">Shipper</TabsTrigger>
                                <TabsTrigger value="consignee">Consignee</TabsTrigger>
                                <TabsTrigger value="nparty">N' Party</TabsTrigger>
                            </TabsList>
                            <TabsContent value="agent">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Agent"
                                                trigger={':'}
                                                open={agentModal}
                                                columnDefs={agentColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setagentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="shipper">
                                <div className="p-4 space-y-4">
                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Shipper"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={shipperColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="consignee">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Consignee"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={shipperColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="nparty">
                                <div className="p-4">
                                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                        <label htmlFor="name" className="text-sm font-medium">
                                            Name
                                        </label>
                                        <div className="flex col-span-3 items-center gap-x-2">
                                            <Input id="code" className="w-20" />
                                            <ModalTable
                                                title="List Consignee"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={shipperColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                            <Input id="name" className="flex-1" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-start">
                                        <label htmlFor="address" className="text-sm font-medium">
                                            Address
                                        </label>
                                        <Textarea
                                            id="address"
                                            className="col-span-3 h-24"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>

                        <div className="grid grid-cols-4 gap-2">
                            <Label htmlFor="date-si-from-shipper">Shipment On Board</Label>
                            <div className="relative col-span-3">
                                <Input id="date-si-from-shipper" placeholder="07/14/2024" />
                                <CalendarIcon className="absolute right-2 top-2 h-4 w-4 text-muted-foreground" />
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-x-2">
                            <Label htmlFor="int-name">
                                Total Number Of Container (In Word)
                            </Label>
                            <Input
                                id="int-name"
                                className="col-span-3"
                                value={mutatedData.airlineCode}
                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            <Label htmlFor="date-si-from-shipper">Cargo Insurance</Label>
                            <RadioGroup defaultValue="option-one" className="flex gap-x-4 gap-y-3 col-span-3">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-one" id="option-one" />
                                    <Label htmlFor="option-one">Not Covered</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-two" id="option-two" />
                                    <Label htmlFor="option-two">Covered</Label>
                                </div>
                            </RadioGroup>
                        </div>
                        <div className="grid grid-cols-4 gap-x-2">
                            <Label htmlFor="int-name">
                                Freight Amount
                            </Label>
                            <Input
                                id="int-name"
                                className="col-span-3"
                                value={mutatedData.airlineCode}
                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-x-2">
                            <Label htmlFor="int-name">
                                Freight Payable At
                            </Label>
                            <Input
                                id="int-name"
                                className="col-span-3"
                                value={mutatedData.airlineCode}
                                onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-start">
                            <label htmlFor="address" className="text-sm font-medium">
                                Description (Add Clause)
                            </label>
                            <Textarea
                                id="address"
                                className="col-span-3 h-24"
                            />
                        </div>
                    </TitleContainer>

                    <TitleContainer title="Shipping Instruction">
                        <section className="grid grid-cols-12 gap-x-2 gap-y-4">
                            <div className="row-span-3 col-span-9 grid gap-y-2">
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Reference
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="date-si-from-shipper">Attention</Label>
                                    <div className="relative col-span-3">
                                        <Input id="date-si-from-shipper" placeholder="07/14/2024" />
                                        <CalendarIcon className="absolute right-2 top-2 h-4 w-4 text-muted-foreground" />
                                    </div>
                                </div>

                                <Tabs defaultValue="shipper" className='border w-3/4'>
                                    <TabsList>
                                        <TabsTrigger value="shipper">Shipper</TabsTrigger>
                                        <TabsTrigger value="consignee">Consignee</TabsTrigger>
                                        <TabsTrigger value="nparty">N' Party</TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="shipper">
                                        <div className="p-4 space-y-4">
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    Name
                                                </label>
                                                <div className="flex col-span-3 items-center gap-x-2">
                                                    <Input id="code" className="w-20" />
                                                    <ModalTable
                                                        title="List Agent"
                                                        trigger={':'}
                                                        open={shipperModal}
                                                        columnDefs={shipperShippingColumn}
                                                        loading={false}
                                                        dataOnly
                                                        onOpenChange={setshipperModal}
                                                        select={find}
                                                        close={close}
                                                    />
                                                    <Input id="name" className="flex-1" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-start">
                                                <label htmlFor="address" className="text-sm font-medium">
                                                    Address
                                                </label>
                                                <Textarea
                                                    id="address"
                                                    className="col-span-3 h-24"
                                                />
                                            </div>
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="consignee">
                                        <div className="p-4">
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    Name
                                                </label>
                                                <div className="flex col-span-3 items-center gap-x-2">
                                                    <Input id="code" className="w-20" />
                                                    <ModalTable
                                                        title="List Agent"
                                                        trigger={':'}
                                                        open={consigneeModal}
                                                        columnDefs={agentColumn}
                                                        loading={false}
                                                        dataOnly
                                                        onOpenChange={setconsigneeModal}
                                                        select={find}
                                                        close={close}
                                                    />
                                                    <Input id="name" className="flex-1" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-start">
                                                <label htmlFor="address" className="text-sm font-medium">
                                                    Address
                                                </label>
                                                <Textarea
                                                    id="address"
                                                    className="col-span-3 h-24"
                                                />
                                            </div>
                                        </div>
                                    </TabsContent>
                                    <TabsContent value="nparty">
                                        <div className="p-4">
                                            <div className="grid grid-cols-4 gap-4 items-center mb-4">
                                                <label htmlFor="name" className="text-sm font-medium">
                                                    Name
                                                </label>
                                                <div className="flex col-span-3 items-center gap-x-2">
                                                    <Input id="code" className="w-20" />
                                                    <ModalTable
                                                        title="List Agent"
                                                        trigger={':'}
                                                        open={npartyModal}
                                                        columnDefs={agentColumn}
                                                        loading={false}
                                                        dataOnly
                                                        onOpenChange={setnpartyModal}
                                                        select={find}
                                                        close={close}
                                                    />
                                                    <Input id="name" className="flex-1" />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-start">
                                                <label htmlFor="address" className="text-sm font-medium">
                                                    Address
                                                </label>
                                                <Textarea
                                                    id="address"
                                                    className="col-span-3 h-24"
                                                />
                                            </div>
                                        </div>
                                    </TabsContent>
                                </Tabs>
                            </div>

                            <div className="col-span-3 border p-2 space-y-2">
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Updated
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Last Updated
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="col-span-3 border p-2 space-y-2">
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Print
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Date Print
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                            </div>
                        </section>

                        <div className="flex justify-between">
                            <p>Shipping Marks</p>
                            <p>Nos. Pkgs & Description of Goods</p>
                            <p>Weight/Meas.</p>
                        </div>
                        <Textarea
                            id="address"
                            className="col-span-3 h-24 bg-green-100"
                        />

                        <div className="grid grid-cols-4 gap-2">
                            <Label htmlFor="date-si-from-shipper">Original B/L</Label>
                            <RadioGroup defaultValue="option-one" className="flex gap-x-4 gap-y-3 col-span-3">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-one" id="option-one" />
                                    <Label htmlFor="option-one">None</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-two" id="option-two" />
                                    <Label htmlFor="option-two">3 (Three)</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-two" id="option-two" />
                                    <Label htmlFor="option-two">Seawaybill</Label>
                                </div>
                            </RadioGroup>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-start">
                            <label htmlFor="address" className="text-sm font-medium">
                                Special Instruction
                            </label>
                            <Textarea
                                id="address"
                                className="col-span-3 h-24"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="int-name">
                                Freight OBL
                            </Label>
                            <div className="col-span-3 grid grid-cols-5 gap-x-4 gap-y-3">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="agent" />
                                    <label
                                        htmlFor="agent"
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        Prepaid
                                    </label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="shipper" />
                                    <label
                                        htmlFor="shipper"
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        Collect
                                    </label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="consignee" />
                                    <label
                                        htmlFor="consignee"
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        Collect At
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            <Label htmlFor="date-si-from-shipper">Collect At</Label>
                            <div className="col-span-3">
                                <div className="flex items-center gap-x-2">
                                    <Input id="code" className="w-20" />
                                    <ModalTable
                                        title="List Billto"
                                        trigger={':'}
                                        open={openAgentModal}
                                        columnDefs={shipperColumn}
                                        loading={false}
                                        dataOnly
                                        onOpenChange={setOpenAgentModal}
                                        select={find}
                                        close={close}
                                    />
                                    <Input id="name" className="w-full" />
                                </div>
                                <Textarea
                                    id="address"
                                    className="col-span-3 h-24"
                                />
                            </div>
                        </div>
                    </TitleContainer>

                    <TitleContainer title="Shipment Advice">
                        <div className="grid grid-cols-3 gap-4">
                            <Label htmlFor="reference">Reference</Label>
                            <Input id="reference" placeholder="SA/10.000268-0/JLSJK/2024" className="col-span-2" />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <Label htmlFor="print-to-agent">Print to Agent</Label>
                            <div className="col-span-2 flex items-center gap-x-2">
                                <Input id="print-to-agent" placeholder="0" />
                                <Label htmlFor="agent-date" className="sr-only">
                                    Date
                                </Label>
                                <Input id="agent-date" placeholder="08/03/2024" />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="print-to-delivery-agent">Print to Delivery Agent</Label>
                            </div>
                            <div className="col-span-2 flex items-center gap-x-2">
                                <Input id="print-to-delivery-agent" placeholder="0" />
                                <Label htmlFor="delivery-agent-date" className="sr-only">
                                    Date
                                </Label>
                                <Input id="delivery-agent-date" placeholder="08/03/2024" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="remarks">Remarks</Label>
                            <Textarea id="remarks" placeholder="Enter your remarks" />
                        </div>
                    </TitleContainer>

                    <TitleContainer title="Telex Release">
                        <div className="flex justify-between">
                            <div className="flex gap-x-4">
                                <TitleContainer title="Fullset">
                                    <RadioGroup defaultValue="option-one" className="flex gap-x-4 gap-y-3 col-span-3">
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-one" id="option-one" />
                                            <Label htmlFor="option-one">Original</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-two" id="option-two" />
                                            <Label htmlFor="option-two">Copy</Label>
                                        </div>
                                    </RadioGroup>
                                </TitleContainer>
                                <TitleContainer title="Release Status">
                                    <RadioGroup defaultValue="option-one" className="flex gap-x-4 gap-y-3 col-span-3">
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-one" id="option-one" />
                                            <Label htmlFor="option-one">Original</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="option-two" id="option-two" />
                                            <Label htmlFor="option-two">Copy</Label>
                                        </div>
                                    </RadioGroup>
                                </TitleContainer>
                            </div>
                            <TitleContainer title="Print">
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Print
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-x-2">
                                    <Label htmlFor="int-name">
                                        Date
                                    </Label>
                                    <Input
                                        id="int-name"
                                        className="col-span-3"
                                        value={mutatedData.airlineCode}
                                        onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                    />
                                </div>
                            </TitleContainer>
                        </div>
                    </TitleContainer>

                    <TitleContainer title="Tracking">
                        <TitleContainer title="Shipment">
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name">
                                    Shipment No
                                </Label>
                                <Input
                                    id="int-name"
                                    className="col-span-3"
                                    value={mutatedData.airlineCode}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                />
                            </div>
                        </TitleContainer>
                        <TitleContainer title="Basic Information">
                            <div className="grid grid-cols-2 gap-x-6">
                                <section className="grid gap-y-2">
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            Place of Receipt
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            Port of Discharge
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            ETD
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            HBL HAWB
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                </section>
                                <section className="grid gap-y-2">
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            Port of Loading
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            Place of Delivery
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            ETA
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 gap-x-2">
                                        <Label htmlFor="int-name">
                                            MBL MAWB
                                        </Label>
                                        <Input
                                            id="int-name"
                                            className="col-span-3"
                                            value={mutatedData.airlineCode}
                                            onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                        />
                                    </div>
                                </section>
                            </div>
                        </TitleContainer>

                        <TitleContainer title="Container Info">
                            <Table
                                loading={false}
                                columnDefs={containerColumn}
                                dataOnly
                            />
                            <div className="flex gap-x-2">
                                <Button onClick={() => setcontainerInfoModal(true)} size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                    Add
                                </Button>
                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                    Edit
                                </Button>
                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                    Delete
                                </Button>
                            </div>
                        </TitleContainer>
                    </TitleContainer>
                </div>
            </TitleContainer>

            <Modal
                title="Container Info"
                open={containerInfoModal}
                close={() => setcontainerInfoModal(false)}
                contentClassName="min-w-[800px]"
                save={() => setcontainerInfoModal(false)}
            >
                <table>
                    <tr>
                        <td className="border p-2">
                            Container No
                        </td>
                        <td className="border p-2" colSpan={2}>
                            <div className="flex gap-x-2">
                                <Input />
                                <ModalTable
                                    title="List Booking Confirmation"
                                    trigger={':'}
                                    open={openAgentModal}
                                    columnDefs={bcColumn}
                                    loading={false}
                                    dataOnly
                                    onOpenChange={setOpenAgentModal}
                                    select={find}
                                    close={close}
                                />
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td className="border p-2">
                            Seal No
                        </td>
                        <td className="border p-2" colSpan={2}>
                            <Input />
                        </td>
                    </tr>
                    <tr>
                        <td className="border p-2">
                            Size / Type
                        </td>
                        <td className="border p-2" colSpan={2}>
                            <Input />
                        </td>
                    </tr>
                    <tr>
                        <td className="border p-2">
                            Quantity
                        </td>
                        <td className="border p-2" colSpan={2}>
                            <Input />
                        </td>
                    </tr>
                    <tr>
                        <td className="border p-2">
                            Status
                        </td>
                        <td className="border p-2" colSpan={2}>
                            <div className="flex gap-x-2">
                                <Select>
                                    <SelectTrigger id="principle-by" className="col-span-3">
                                        <SelectValue placeholder="Stored" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1">Stored</SelectItem>
                                        <SelectItem value="2">2 - ABC</SelectItem>
                                        <SelectItem value="3">3 - XYZ</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Input />
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td className="border p-2">
                            Vessel
                        </td>
                        <td className="border p-2" colSpan={2}>
                            <div className="flex gap-x-2">
                                <Input />
                                <ModalTable
                                    title="List Booking Confirmation"
                                    trigger={':'}
                                    open={openAgentModal}
                                    columnDefs={bcColumn}
                                    loading={false}
                                    dataOnly
                                    onOpenChange={setOpenAgentModal}
                                    select={find}
                                    close={close}
                                />
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td rowSpan={2} className="border p-2">
                            Location
                        </td>
                        <td className="border p-2">
                            City
                        </td>
                        <td className="border p-2">
                            <div className="flex gap-x-2">
                                <Input className="w-20" />
                                <ModalTable
                                    title="List Booking Confirmation"
                                    trigger={':'}
                                    open={openAgentModal}
                                    columnDefs={bcColumn}
                                    loading={false}
                                    dataOnly
                                    onOpenChange={setOpenAgentModal}
                                    select={find}
                                    close={close}
                                />
                                <Input />
                                <Input />
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td className="border p-2">
                            Airport / Port
                        </td>
                        <td className="border p-2">
                            <div className="flex gap-x-2">
                                <Input className="w-20" />
                                <ModalTable
                                    title="List Booking Confirmation"
                                    trigger={':'}
                                    open={openAgentModal}
                                    columnDefs={bcColumn}
                                    loading={false}
                                    dataOnly
                                    onOpenChange={setOpenAgentModal}
                                    select={find}
                                    close={close}
                                />
                                <Input />
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td className="border p-2">
                            Description
                        </td>
                        <td className="border p-2" colSpan={2}>
                            <Textarea id="remarks" />
                        </td>
                    </tr>
                </table>
            </Modal>
            <Modal
                title="Warning"
                open={invalidBLModal}
                close={() => setinvalidBLModal(false)}
            >
                <div className="flex gap-x-4 items-center justify-center">
                    <MdWarning className="text-5xl text-amber-400" />
                    <p>
                        Invalid BL Form...!!
                    </p>
                </div>
            </Modal>
        </div>
    )
}