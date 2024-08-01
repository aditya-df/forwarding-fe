"use client"

import { useEffect, useState } from 'react'
import { ColDef } from "ag-grid-community";

import { useStore } from '@/stores/airports/useStore'
import { Data } from '@/stores/airports/model';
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
import { Cross2Icon, FilePlusIcon } from '@radix-ui/react-icons';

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
                    <DialogTitle>Master Airport</DialogTitle>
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
                            International Code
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
                            Name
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
                                    {/* <Table
                                        rowData={continentData}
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
                </div>
            </DialogContent>
        </Dialog>
    )
}

function ModalConfirmation({ open, save, close, data }: modal) {
    return (
        <Dialog open={open} onOpenChange={close}>
            <DialogContent className="sm:max-w-[420px]">
                <div className="flex flex-col items-center justify-center gap-6 px-6 py-8">
                    <div className="space-y-2 text-center">
                        <h3 className="text-2xl font-bold">Are you sure?</h3>
                        <p className="text-muted-foreground">
                            Please confirm that you wish to proceed with this action. Note that this change is irreversible.
                        </p>
                    </div>
                    <div className="flex w-full justify-between gap-4">
                        <Button variant="outline" onClick={close}>Cancel</Button>
                        <Button className="flex-1" onClick={save}>Confirm</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
function ModalNotification({ open, save, close, data }: modal) {
    return (
        <Dialog open={open} onOpenChange={close}>
            <DialogContent className="sm:max-w-[420px]">
                <div className="flex flex-col items-center justify-center gap-6 px-6 py-8">
                    <div className="space-y-2 text-center">
                        <h3 className="text-2xl font-bold">Information</h3>
                        <p className="text-muted-foreground">
                            Please select Data first
                        </p>
                    </div>
                    <div className="flex w-full justify-between gap-4">
                        <Button className="flex-1" onClick={close}>Ok</Button>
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
        { field: "code", headerName: 'Code', cellStyle: { textAlign: 'center' } },
        { field: "airportName", headerName: 'Airport Name' },
        { field: "airportCode", headerName: 'Int. Code' },
        { field: "city", headerName: 'City' },
        { field: "country", headerName: 'Country' },
        { field: "continent", headerName: 'Continent' },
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
                <h1 className="text-2xl font-bold">Master Airport</h1>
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
