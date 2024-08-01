"use client"

import { useEffect, useState } from 'react'
import { ColDef } from "ag-grid-community";

import { useStore } from '@/stores/users/useStore'
import { Data } from '@/stores/users/model';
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
                    <DialogTitle>Privileged User Set Up</DialogTitle>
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
                            User Code
                        </Label>
                        <Input id="code" className="col-span-3" value={mutatedData.id} />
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
                            Password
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
                            Company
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
                            City
                        </Label>
                        <div className="col-span-3 flex gap-2">
                            <Input id="continent_code" className="w-16" disabled />
                            <Input id="continent_name" className="flex-1" disabled />
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="initial-company" className="text-right">
                            User Type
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

                    <div className='border rounded pb-4'>
                        <h3 className='py-1 px-4 bg-blue-100'>Position</h3>

                        <div className="px-4 mt-4 space-y-4">
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="int-name" className="text-right">
                                    Department
                                </Label>
                                <RadioGroup defaultValue="comfortable" className='flex col-span-3 justify-between'>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="sea" id="r2" />
                                        <Label htmlFor="r2">Accounting</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="air" id="r3" />
                                        <Label htmlFor="r3">Marketing</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="operational" id="r4" />
                                        <Label htmlFor="r4">Operational</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="custservice" id="r5" />
                                        <Label htmlFor="r5">Cust Service</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="tax" id="r6" />
                                        <Label htmlFor="r6">Tax</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="int-name" className="text-right">
                                    Title
                                </Label>
                                <RadioGroup defaultValue="comfortable" className='flex col-span-3 justify-between'>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="director" id="t1" />
                                        <Label htmlFor="t1">Director</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="gmanager" id="t2" />
                                        <Label htmlFor="t2">General Mgr</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="manager" id="t3" />
                                        <Label htmlFor="t3">Manager</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="staff" id="t4" />
                                        <Label htmlFor="t4">Staff</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                        </div>
                    </div>

                    <div className='border rounded pb-4'>
                        <h3 className='py-1 px-4 bg-blue-100'>Job Owner</h3>


                        <div className="px-4 mt-4 space-y-4">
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
                <h1 className="text-2xl font-bold">Master User</h1>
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
