"use client"

import { useEffect, useState } from 'react'
import { ColDef } from "ag-grid-community";

import { useStore } from '@/stores/billOfLadings/useStore'
import { Data } from '@/stores/billOfLadings/model';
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
    const [mutatedData, setMutatedData] = useState(new Data())
    useEffect(() => {
        setMutatedData({ ...data })
    }, [data])

    return (
        <Dialog open={open} onOpenChange={close}>
            <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
                <DialogHeader className='sticky top-0 bg-background pt-6 pb-2 border-b'>
                    <DialogTitle>Master Bill of Lading</DialogTitle>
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
                        <RadioGroup defaultValue="comfortable" className='flex'>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="sea" id="r2" />
                                <Label htmlFor="r2">Sea</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="air" id="r3" />
                                <Label htmlFor="r3">Air</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="initial-company" className="text-right">
                            From Code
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
                            From Name
                        </Label>
                        <Input
                            id="initial-company"
                            className="col-span-3"
                            value={mutatedData.airlineName}
                            onChange={(e) => setMutatedData({ ...mutatedData, airlineName: e.target.value })}
                        />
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
            headerName: 'billNo'
        },
        { field: "code", headerName: 'Shipment By' },
        { field: "airlineCode", headerName: 'From' },
        { field: "airlineName", headerName: 'BL Name' },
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
                <h1 className="text-2xl font-bold">Master Bill of Lading</h1>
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
