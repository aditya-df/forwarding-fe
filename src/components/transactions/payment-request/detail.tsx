'use client'
import { useState } from "react"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

import TitleContainer from "@/components/layouts/TitledContainer"
import ModalSubHeader from "@/components/widget/modal/subHeader"

import { Data } from "@/stores/master/airlines/model"
import { Button } from "@/components/ui/button"
import { IoMdPrint } from "react-icons/io"
import { MdCancel, MdClose, MdExpandCircleDown } from "react-icons/md"
import { CalendarIcon, CheckIcon, FileIcon, PlusIcon, ViewGridIcon } from "@radix-ui/react-icons"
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
import { FaCheck } from "react-icons/fa"
import { SlMagnifier } from "react-icons/sl"

export default function DetailShipmentOrder() {
    const [mutatedData, setMutatedData] = useState(new Data())
    const find = () => {
        console.log(mutatedData)
    }

    const [openAgentModal, setOpenAgentModal] = useState(false)
    const [customerModal, setcustomerModal] = useState(false)
    const [personalModal, setpersonalModal] = useState(false)
    const [accountModal, setaccountModal] = useState(false)
    const [beingPaymentModal, setbeingPaymentModal] = useState(false)
    const [marginRateModal, setmarginRateModal] = useState(false)
    const [socRateModal, setsocRateModal] = useState(false)
    const [portModal, setportModal] = useState(false)
    const close = () => setOpenAgentModal(false)

    const [shipmentColumn, setBcColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Shipment Order', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Principle By', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'ETD' },
        { field: "airlineName", headerName: 'Shipper' },
        { field: "airlineName", headerName: 'Agent' },
    ])
    const [customerColumn, setCustomerColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Name', cellStyle: { textAlign: 'center' } },
    ])

    const [beingPaymentColumn, setBeingPaymentColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Paid', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Description' },
        { field: "airlineName", headerName: 'Amount USD' },
        { field: "airlineName", headerName: 'Amount IDR' },
        { field: "airlineName", headerName: 'CTC' },
        { field: "airlineName", headerName: 'PPN %' },
        { field: "airlineName", headerName: 'Faktur No.' },
        { field: "airlineName", headerName: 'NoPol Truck' },
        { field: "airlineName", headerName: 'Driver' },
    ])
    const [accountColumn, setaccountColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Name', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Crr' },
        { field: "airlineName", headerName: 'Payment' },
        { field: "airlineName", headerName: 'Type' },
        { field: "airlineName", headerName: 'Ctc' },
        { field: "airlineName", headerName: 'CT' },
    ])
    const [marginRateColumn, setmarginRateColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Margin No.', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Principle', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Valid From' },
        { field: "airlineName", headerName: 'Valid To' },
        { field: "airlineName", headerName: 'Port Name' },
        { field: "airlineName", headerName: 'Type' },
        { field: "airlineName", headerName: 'Cont Size' },
        { field: "airlineName", headerName: 'Rate' },
        { field: "airlineName", headerName: 'Cost Name' },
        { field: "airlineName", headerName: 'Description' },
        { field: "airlineName", headerName: 'USD Rate' },
    ])
    const [socRateColumn, setsocRateColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Principle', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'SSLine' },
        { field: "airlineName", headerName: 'Crr' },
        { field: "airlineName", headerName: 'Rate 20\'' },
        { field: "airlineName", headerName: 'Rate 20\'' },
        { field: "airlineName", headerName: 'Rate HC' },
        { field: "airlineName", headerName: 'Term Slot Rate' },
        { field: "airlineName", headerName: 'Term Payment' },
        { field: "airlineName", headerName: 'Remarks' },
    ])
    const [portColumn, setportColumn] = useState<ColDef[]>([
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "id", headerName: 'Name', cellStyle: { textAlign: 'center' } },
        { field: "airlineCode", headerName: 'Country Name' },
    ])

    return (
        <div className="p-4">
            <TitleContainer title="Payment Request - Sea Export">
                <div className="flex gap-x-2 pb-1 border-b w-full justify-between">
                    <div>
                        <ModalSubHeader
                            save={find}
                            close={find}
                            approvalByAccMgr={find}
                            openApprovalByAccMgr={find}
                            approvalGeneralPR={find}
                            approvalMKT={find}
                        />
                    </div>

                    <div className="flex gap-x-2 items-center">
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
                </div>

                <div className="grid gap-y-2 w-10/12">
                    <div className="grid grid-cols-2 gap-x-4">
                        <div className="grid gap-y-2 row-span-3">
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name" className="text-rose-600">
                                    Payment Form
                                </Label>
                                <RadioGroup defaultValue="option-one" className="col-span-3 flex justify-between">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-two" id="option-two" />
                                        <Label htmlFor="option-two">Payment Request</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-one" id="option-one" />
                                        <Label htmlFor="option-one">General Pay. Request</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name">
                                    Type
                                </Label>
                                <RadioGroup defaultValue="option-one" className="col-span-3 flex justify-between">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-two" id="option-two" />
                                        <Label htmlFor="option-two">Non - Cost To Cost</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="option-one" id="option-one" />
                                        <Label htmlFor="option-one">Cost To Cost</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name">
                                    Pay. Request No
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
                                <Label htmlFor="booking-confirmation-no">Printing</Label>
                                <div className="flex items-center space-x-2 col-span-3">
                                    <Input id="booking-confirmation-no" />
                                    <Input id="booking-confirmation-no" />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name">
                                    DN Vendor
                                </Label>
                                <Input
                                    id="int-name"
                                    className="col-span-3"
                                    value={mutatedData.airlineCode}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineCode: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid gap-y-2">
                            <section className="grid grid-cols-2 gap-x-2">
                                <div className="grid gap-y-2 row-span-2">
                                    <div className="grid grid-cols-4 gap-2">
                                        <Label htmlFor="booking-confirmation-no">Shipment Order</Label>
                                        <div className="flex items-center space-x-2 col-span-3">
                                            <Input id="booking-confirmation-no" readOnly />
                                            <ModalTable
                                                title="List Booking Confirmation"
                                                trigger={':'}
                                                open={openAgentModal}
                                                columnDefs={shipmentColumn}
                                                loading={false}
                                                dataOnly
                                                onOpenChange={setOpenAgentModal}
                                                select={find}
                                                close={close}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-2">
                                        <Label htmlFor="booking-confirmation-no">ETD / ETA</Label>
                                        <div className="flex items-center space-x-2 col-span-3">
                                            <Input id="booking-confirmation-no" readOnly />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-4 gap-2">
                                    <Label htmlFor="booking-confirmation-no">Principle By</Label>
                                    <div className="flex items-center space-x-2 col-span-3">
                                        <Input id="booking-confirmation-no" readOnly />
                                    </div>
                                </div>
                            </section>

                            <div className="grid grid-cols-3 gap-x-4">
                                <div className="col-span-2">
                                    <TitleContainer title="Payment To" className="h-full">
                                        <RadioGroup defaultValue="option-one" className="flex justify-between">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">SSLine</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">EMKL</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">Discount</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">Depo</Label>
                                            </div>
                                        </RadioGroup>
                                    </TitleContainer>
                                </div>
                                <TitleContainer title="Rate">
                                    <div className="flex items-center space-x-2 col-span-3">
                                        <Input id="booking-confirmation-no" />
                                        <Input id="booking-confirmation-no" />
                                    </div>
                                </TitleContainer>
                            </div>

                            <div className="grid gap-y-2">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <label htmlFor="name" className="text-sm font-medium">
                                        Customer
                                    </label>
                                    <div className="flex col-span-3 items-center gap-x-2">
                                        <Input id="code" className="w-20" />
                                        <ModalTable
                                            title="List Customer"
                                            trigger={':'}
                                            open={customerModal}
                                            columnDefs={customerColumn}
                                            loading={false}
                                            dataOnly
                                            onOpenChange={setcustomerModal}
                                            select={find}
                                            close={close}
                                        />
                                        <Input id="name" className="flex-1" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <label htmlFor="name" className="text-sm font-medium">
                                        Personal
                                    </label>
                                    <div className="flex col-span-3 items-center gap-x-2">
                                        <Input id="code" className="w-20" />
                                        <ModalTable
                                            title="List Personal"
                                            trigger={':'}
                                            open={personalModal}
                                            columnDefs={customerColumn}
                                            loading={false}
                                            dataOnly
                                            onOpenChange={setpersonalModal}
                                            select={find}
                                            close={close}
                                        />
                                        <Input id="name" className="flex-1" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <TitleContainer title="Being For Payment">
                        <Table
                            loading={false}
                            columnDefs={beingPaymentColumn}
                            dataOnly
                        />
                        <div className="flex justify-between items-center">
                            <div className="flex justify-center gap-x-4">
                                <Modal
                                    trigger="Add"
                                    title="Payment Request on Shipment Sea Export"
                                    open={beingPaymentModal}
                                    onOpenChange={setbeingPaymentModal}
                                    contentClassName="min-w-[1000px]"
                                    save={() => { setbeingPaymentModal(false) }}
                                    close={() => { setbeingPaymentModal(false) }}
                                    customButton={
                                        <div className="float-right flex w-fit gap-x-2">
                                            <Button onClick={() => setmarginRateModal(true)} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                                <SlMagnifier className="mr-2 h-4 w-4" />Margin Rate
                                            </Button>
                                            <Button onClick={() => setsocRateModal(true)} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                                                <SlMagnifier className="mr-2 h-4 w-4" />SOC Rate
                                            </Button>
                                        </div>
                                    }
                                >
                                    <table>
                                        <tr>
                                            <td className="border p-2">
                                                Account
                                            </td>
                                            <td colSpan={3} className="border p-2">
                                                <div className="flex gap-x-2 justify-between">
                                                    <div className="flex items-center space-x-2 col-span-3">
                                                        <Input id="booking-confirmation-no" readOnly />
                                                        <ModalTable
                                                            title="List Account"
                                                            trigger={':'}
                                                            open={accountModal}
                                                            columnDefs={accountColumn}
                                                            loading={false}
                                                            dataOnly
                                                            onOpenChange={setaccountModal}
                                                            select={find}
                                                            close={close}
                                                        />
                                                    </div>

                                                    <RadioGroup defaultValue="option-one" className="flex justify-between">
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                            <Label htmlFor="option-two">Paid</Label>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                            <Label htmlFor="option-one">Not Paid</Label>
                                                        </div>
                                                    </RadioGroup>

                                                    <RadioGroup defaultValue="option-one" className="flex justify-between">
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                            <Label htmlFor="option-two">20</Label>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                            <Label htmlFor="option-one">40</Label>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                            <Label htmlFor="option-one">45</Label>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                            <Label htmlFor="option-one">M3</Label>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                            <Label htmlFor="option-one">All</Label>
                                                        </div>
                                                    </RadioGroup>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border p-2">
                                                Account Name
                                            </td>
                                            <td colSpan={3} className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border p-2">
                                                Description
                                            </td>
                                            <td colSpan={3} className="border p-2">
                                                <Textarea id="booking-confirmation-no" readOnly />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border p-2">

                                            </td>
                                            <td colSpan={3} className="border p-2">
                                                <div className="flex gap-x-2 justify-between">
                                                    <RadioGroup defaultValue="option-one" className="flex justify-between">
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-two" id="option-two" />
                                                            <Label htmlFor="option-two">USD</Label>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="option-one" id="option-one" />
                                                            <Label htmlFor="option-one">IDR</Label>
                                                        </div>
                                                    </RadioGroup>

                                                    <div className="flex items-center space-x-2">
                                                        <Checkbox id="agent" />
                                                        <label
                                                            htmlFor="agent"
                                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                        >
                                                            Cost Trucking
                                                        </label>
                                                    </div>

                                                    <div className="flex items-center space-x-2">
                                                        <Checkbox id="agent" />
                                                        <label
                                                            htmlFor="agent"
                                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                        >
                                                            Cost To Cost
                                                        </label>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border p-2">
                                                Quantity Unit
                                            </td>
                                            <td className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                            <td className="border p-2">
                                                Original Rate
                                            </td>
                                            <td className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border p-2">
                                                Per Unit Cost
                                            </td>
                                            <td className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                            <td className="border p-2">
                                                Original USD
                                            </td>
                                            <td className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border p-2">
                                                Amount
                                            </td>
                                            <td className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                            <td className="border p-2">
                                                Different Cost
                                            </td>
                                            <td className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td colSpan={2} className="border p-2">
                                                <div className="flex justify-between">

                                                    <div className="flex items-center space-x-2">
                                                        <Checkbox id="agent" />
                                                        <label
                                                            htmlFor="agent"
                                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                        >
                                                            Include VAT 10%
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <Checkbox id="agent" />
                                                        <label
                                                            htmlFor="agent"
                                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                        >
                                                            Include VAT - 11%
                                                        </label>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border p-2">
                                                Faktur No.
                                            </td>
                                            <td className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td colSpan={2} className="border p-2">
                                                <div className="flex justify-between">

                                                    <div className="flex items-center space-x-2">
                                                        <Checkbox id="agent" />
                                                        <label
                                                            htmlFor="agent"
                                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                        >
                                                            Include VAT 1%
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <Checkbox id="agent" />
                                                        <label
                                                            htmlFor="agent"
                                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                        >
                                                            Include VAT - 1.1%
                                                        </label>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border p-2">
                                                Faktur Date
                                            </td>
                                            <td className="border p-2">
                                                <Input id="booking-confirmation-no" readOnly />
                                            </td>
                                        </tr>
                                    </table>
                                </Modal>
                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                    Add
                                </Button>
                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                    Edit
                                </Button>
                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                    Delete
                                </Button>
                            </div>
                            <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                Add Trucking
                            </Button>
                        </div>
                    </TitleContainer>

                    <div className="grid grid-cols-8 gap-x-4">
                        <TitleContainer title="Total USD">
                            <RadioGroup defaultValue="option-one" className="flex justify-between">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-two" id="option-two" />
                                    <Label htmlFor="option-two">Paid</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-one" id="option-one" />
                                    <Label htmlFor="option-one">Not Paid</Label>
                                </div>
                            </RadioGroup>
                        </TitleContainer>
                        <TitleContainer title="Total IDR">
                            <RadioGroup defaultValue="option-one" className="flex justify-between">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-two" id="option-two" />
                                    <Label htmlFor="option-two">Paid</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="option-one" id="option-one" />
                                    <Label htmlFor="option-one">Not Paid</Label>
                                </div>
                            </RadioGroup>
                        </TitleContainer>
                        <div className="col-span-2">
                            <TitleContainer title="Total USD">
                                <Input id="name" className="flex-1" />
                            </TitleContainer>
                        </div>

                        <TitleContainer title="PPN USD">
                            <Input id="name" className="flex-1" />
                        </TitleContainer>
                        <div className="col-span-2">
                            <TitleContainer title="Total IDR">
                                <Input id="name" className="flex-1" />
                            </TitleContainer>
                        </div>
                        <TitleContainer title="PPN IDR">
                            <Input id="name" className="flex-1" />
                        </TitleContainer>
                    </div>
                </div>
            </TitleContainer>

            <Modal
                title="List Margin Rate"
                open={marginRateModal}
                close={() => setmarginRateModal(false)}
                contentClassName="min-w-[800px]"
            >
                <div className="grid gap-y-2">
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <label htmlFor="name" className="text-sm font-medium">
                            Period
                        </label>
                        <div className="flex col-span-3 items-center gap-x-2">
                            <Select>
                                <SelectTrigger id="principle-by" className="col-span-3">
                                    <SelectValue placeholder="Agustus" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">Januari</SelectItem>
                                    <SelectItem value="2">Februari</SelectItem>
                                    <SelectItem value="3">Maret</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select>
                                <SelectTrigger id="principle-by" className="col-span-3">
                                    <SelectValue placeholder="2024" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">2024</SelectItem>
                                    <SelectItem value="2">2023</SelectItem>
                                    <SelectItem value="3">2022</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <label htmlFor="name" className="text-sm font-medium">
                            Dest. Port
                        </label>
                        <div className="flex col-span-3 items-center gap-x-2">
                            <Input id="code" className="w-20" />
                            <ModalTable
                                title="List Port"
                                trigger={':'}
                                open={portModal}
                                columnDefs={portColumn}
                                loading={false}
                                dataOnly
                                onOpenChange={setportModal}
                                select={find}
                                close={close}
                            />
                            <Input id="name" className="flex-1" />
                        </div>
                    </div>
                    <Table
                        columnDefs={marginRateColumn}
                        loading={false}
                    />
                </div>
            </Modal>
            <Modal
                title="List Margin Rate"
                open={socRateModal}
                close={() => setsocRateModal(false)}
                contentClassName="min-w-[800px]"
            >
                <div className="grid gap-y-2">
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <label htmlFor="name" className="text-sm font-medium">
                            Period
                        </label>
                        <div className="flex col-span-3 items-center gap-x-2">
                            <Select>
                                <SelectTrigger id="principle-by" className="col-span-3">
                                    <SelectValue placeholder="Agustus" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">Januari</SelectItem>
                                    <SelectItem value="2">Februari</SelectItem>
                                    <SelectItem value="3">Maret</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select>
                                <SelectTrigger id="principle-by" className="col-span-3">
                                    <SelectValue placeholder="2024" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">2024</SelectItem>
                                    <SelectItem value="2">2023</SelectItem>
                                    <SelectItem value="3">2022</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <Table
                        columnDefs={socRateColumn}
                        loading={false}
                    />
                </div>
            </Modal>
        </div >
    )
}