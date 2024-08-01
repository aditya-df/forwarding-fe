"use client"

import { useEffect, useState } from 'react'
import { ColDef } from "ag-grid-community";

import { useStore } from '@/stores/storages/useStore'
import { Data } from '@/stores/storages/model';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"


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
                    <DialogTitle>Master Storage</DialogTitle>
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
                            Name
                        </Label>
                        <Input id="code" className="col-span-3" value={mutatedData.id} />
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="initial-company" className="text-right">
                            Shipment Status
                        </Label>
                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Shipment Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Freehand</SelectItem>
                                <SelectItem value="dark">Nominasi</SelectItem>
                                <SelectItem value="system">Corporate</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="border rounded">
                        <h1 className='py-1 text-center bg-blue-50 text-blue-500 font-semibold'>Description</h1>
                        <div className="p-2 h-40 overflow-y-auto">

                        </div>
                    </div>
                    <div className="flex gap-x-2">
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
            headerName: 'del'
        },
        { field: "code", headerName: 'Code' },
        { field: "airlineCode", headerName: 'Group Name' },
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
                <h1 className="text-2xl font-bold">Master Storage</h1>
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
