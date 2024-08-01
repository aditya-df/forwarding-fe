"use client"

import { useEffect, useState } from 'react'
import { ColDef } from "ag-grid-community";

import { useStore } from '@/stores/contacts/useStore'
import { Data } from '@/stores/contacts/model';
import { dateFormat } from '@/lib/utils'
import { useStore as useStoreCities } from '@/stores/cities/useStore'
import { Data as DataCities } from '@/stores/cities/model'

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
import { Cross2Icon, FilePlusIcon } from '@radix-ui/react-icons';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

import ModalConfirmation from '@/components/widget/modalConfirmation';
import ModalNotification from '@/components/widget/modalNotification';

interface modal {
    open: boolean
    save: (data: any) => void
    close: () => void
    data?: any
}
function ModalCreate({ open, save, close, data }: modal) {
    const citiesStore = useStoreCities()
    const { data: citiesData } = citiesStore

    const [mutatedData, setMutatedData] = useState(new Data())
    useEffect(() => {
        citiesStore.getList({ page: 1, limit: 10 })
    }, [])
    useEffect(() => {
        setMutatedData({ ...data })
    }, [data])

    const [columnDefs, setColumnDefs] = useState<ColDef[]>([
        { field: "internationalCode", headerName: 'Int. City', cellStyle: { textAlign: 'center' } },
        { field: "name", headerName: 'City Name' },
    ])

    const [cityModal, setCityModal] = useState(false)
    const setCitySelected = (city: any) => {
        if (city && city.id !== undefined) {
            // setContinentModal(false)
            // setMutatedData({
            //     ...mutatedData, country: {
            //         name: country.name,
            //         id: country.id,
            //         internationalCode: country.internationalCode
            //     }
            // })
        }
    }

    return (
        <Dialog open={open} onOpenChange={close}>
            <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
                <DialogHeader className='sticky top-0 bg-background pt-6 pb-2 border-b'>
                    <DialogTitle>Master Contact</DialogTitle>
                    <DialogDescription className='mt-2'>
                        <Button onClick={() => save(mutatedData)} variant={'ghost'} size={'sm'} type='submit' className='hover:bg-gray-200'>
                            <FilePlusIcon className="mr-2 h-4 w-4" />Save
                        </Button>
                        <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                            <Cross2Icon className="mr-2 h-4 w-4" />Close
                        </Button>
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="code" className="text-right">
                            Code
                        </Label>
                        <Input id="code" className="col-span-3" disabled value={mutatedData.id} />
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="int-name" className="text-right">
                            Cc Status
                        </Label>
                        <RadioGroup defaultValue="comfortable" className='flex col-span-3'>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="pt" id="c1" />
                                <Label htmlFor="c1">PT</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="cv" id="c2" />
                                <Label htmlFor="c2">CV</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="other" id="c3" />
                                <Label htmlFor="c3">Other</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="int-name" className="text-right">
                            Name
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
                            Address
                        </Label>
                        <Textarea placeholder="Type address here." className='col-span-3' />
                    </div>
                    <div className="grid grid-cols-4">
                        <Button size={'sm'} className='bg-green-500 hover:bg-green-600 col-start-2'>
                            Multi Addreses
                        </Button>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="initial-company" className="text-right">
                            Contact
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
                            Postal Code
                        </Label>
                        <Input
                            id="initial-company"
                            className="col-span-3"
                            value={mutatedData.airlineName}
                            onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="int-name" className="text-right">
                            Shipment Status
                        </Label>
                        <RadioGroup defaultValue="comfortable" className='flex col-span-3'>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="freehand" id="s1" />
                                <Label htmlFor="s1">Freehand</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="nominatee" id="s2" />
                                <Label htmlFor="s2">Nominate</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="corporate" id="s3" />
                                <Label htmlFor="s3">Corporate</Label>
                            </div>
                        </RadioGroup>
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
                            Fax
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
                            NPWP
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
                            NPPKP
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
                            NIK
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
                        <Label htmlFor="city" className="text-right">
                            City
                        </Label>
                        <div className="col-span-3 flex gap-2">
                            <Input id="continent_code" className="w-16" disabled />
                            <Dialog open={cityModal} onOpenChange={setCityModal}>
                                <DialogTrigger>
                                    <Button variant={'outline'}>:</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <div className="mb-2 flex items-center justify-between">
                                        <h1 className="text-2xl font-bold">Country</h1>
                                    </div>
                                    <Table
                                        rowData={citiesData}
                                        columnDefs={columnDefs}
                                        dataOnly
                                        setRowSelection={setCitySelected}
                                    />
                                </DialogContent>
                            </Dialog>
                            <Input id="continent_name" className="flex-1" disabled />
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="city" className="text-right">
                            Country
                        </Label>
                        <div className="col-span-3 flex gap-2">
                            <Input id="continent_code" className="w-16" disabled />
                            <Input id="continent_name" className="flex-1" disabled />
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="city" className="text-right">
                            Continent
                        </Label>
                        <div className="col-span-3 flex gap-2">
                            <Input id="continent_code" className="w-16" disabled />
                            <Input id="continent_name" className="flex-1" disabled />
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="city" className="text-right">
                            Marketing
                        </Label>
                        <div className="col-span-3 flex gap-2">
                            <Input id="continent_code" className="w-16" disabled />
                            <Dialog open={cityModal} onOpenChange={setCityModal}>
                                <DialogTrigger>
                                    <Button variant={'outline'}>:</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <div className="mb-2 flex items-center justify-between">
                                        <h1 className="text-2xl font-bold">Country</h1>
                                    </div>
                                    <Table
                                        rowData={citiesData}
                                        columnDefs={columnDefs}
                                        dataOnly
                                        setRowSelection={setCitySelected}
                                    />
                                </DialogContent>
                            </Dialog>
                            <Input id="continent_name" className="flex-1" disabled />
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="int-name" className="text-right">
                            Oversea (Luar Negeri)
                        </Label>
                        <RadioGroup defaultValue="comfortable" className='flex col-span-3'>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="yes" id="o1" />
                                <Label htmlFor="o1">yes</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="no" id="o2" />
                                <Label htmlFor="o2">No</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="int-name" className="text-right">
                            Contact Type
                        </Label>
                        <div className="col-span-3 grid grid-cols-5 gap-x-4 gap-y-3">
                            <div className="flex items-center space-x-2">
                                <Checkbox id="agent" />
                                <label
                                    htmlFor="agent"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    Agent
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="shipper" />
                                <label
                                    htmlFor="shipper"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    Shipper
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="consignee" />
                                <label
                                    htmlFor="consignee"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    Consignee
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="emkl" />
                                <label
                                    htmlFor="emkl"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    EMKL
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="IATA" />
                                <label
                                    htmlFor="IATA"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    IATA
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="ssline" />
                                <label
                                    htmlFor="ssline"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    SSLine
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="depo" />
                                <label
                                    htmlFor="depo"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    Depo
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="trucking" />
                                <label
                                    htmlFor="trucking"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    Trucking
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="general" />
                                <label
                                    htmlFor="general"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    General
                                </label>
                            </div>

                        </div>
                    </div>

                    <div className='border rounded pb-4'>
                        <h3 className='py-1 px-4 bg-blue-100'>Contact as Agent</h3>

                        <div className="px-4 mt-4 space-y-4">
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="city" className="text-right">
                                    Group
                                </Label>
                                <div className="col-span-3 flex gap-2">
                                    <Input id="continent_code" className="w-16" disabled />
                                    <Dialog open={cityModal} onOpenChange={setCityModal}>
                                        <DialogTrigger>
                                            <Button variant={'outline'}>:</Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <div className="mb-2 flex items-center justify-between">
                                                <h1 className="text-2xl font-bold">Country</h1>
                                            </div>
                                            <Table
                                                rowData={citiesData}
                                                columnDefs={columnDefs}
                                                dataOnly
                                                setRowSelection={setCitySelected}
                                            />
                                        </DialogContent>
                                    </Dialog>
                                    <Input id="continent_name" className="flex-1" disabled />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="int-name" className="text-right self-start">
                                    Principle
                                </Label>
                                <div className="col-span-3 space-y-4">
                                    <Select>
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Job Owner" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="light">1 - JLS</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    <div className="border rounded w-3/4">
                                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Name</h1>
                                        <div className="p-2 h-40 overflow-y-auto">

                                        </div>
                                    </div>

                                    <div className="flex gap-x-2">
                                        <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                            Add
                                        </Button>
                                        <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="city" className="text-right">
                            Credit Term
                        </Label>
                        <Input
                            id="initial-company"
                            className="col-span-2"
                            value={mutatedData.airlineName}
                            onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                        />
                        <p>Days</p>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="city" className="text-right">
                            Credit Term IDR (Max)
                        </Label>
                        <Input
                            id="initial-company"
                            className="col-span-3"
                            value={mutatedData.airlineName}
                            onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="city" className="text-right">
                            Credit Term USD (Max)
                        </Label>
                        <Input
                            id="initial-company"
                            className="col-span-3"
                            value={mutatedData.airlineName}
                            onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="city" className="text-right">
                            Latest Shipment Date
                        </Label>
                        <Input
                            id="initial-company"
                            className="col-span-3"
                            value={mutatedData.airlineName}
                            onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                        />
                    </div>

                    <div className='border rounded pb-4'>
                        <h3 className='py-1 px-4 bg-blue-100'>Bank Account</h3>


                        <div className="px-4 mt-4 space-y-4">
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="city" className="text-right">
                                    Account No
                                </Label>
                                <Input
                                    id="initial-company"
                                    className="col-span-3"
                                    value={mutatedData.airlineName}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="city" className="text-right">
                                    Account Bank Name
                                </Label>
                                <Input
                                    id="initial-company"
                                    className="col-span-3"
                                    value={mutatedData.airlineName}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="city" className="text-right">
                                    Account Name
                                </Label>
                                <Input
                                    id="initial-company"
                                    className="col-span-3"
                                    value={mutatedData.airlineName}
                                    onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                                />
                            </div>

                            <div className="border rounded">
                                <div className="flex">
                                    <h1 className='w-full py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Account No</h1>
                                    <h1 className='w-full py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Account Bank Name</h1>
                                    <h1 className='w-full py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Account Name</h1>
                                </div>
                                <div className="p-2 h-40 overflow-y-auto">

                                </div>
                            </div>

                            <div className="flex gap-x-2">
                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                    Add
                                </Button>
                                <Button size={'sm'} className='bg-green-500 hover:bg-green-600'>
                                    Delete
                                </Button>
                            </div>
                        </div>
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
        { field: "code", headerName: 'Username' },
        { field: "airportName", headerName: 'Name' },
        { field: "airportCode", headerName: 'Email' },
        { field: "city", headerName: 'Department' },
        { field: "country", headerName: 'Company' },
        { field: "createdAt", headerName: 'Entry Date', valueFormatter: p => dateFormat(p.value) },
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
                <h1 className="text-2xl font-bold">Master Contact</h1>
            </div>
            <div>
                <Table
                    loading={loading}
                    rowData={dataStore}
                    columnDefs={columnDefs}
                    setModalType={setModalType}
                    reload={loadData}
                    setRowSelection={setSelectedData}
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
