"use client"

import { useEffect, useState } from 'react'
import { ColDef } from "ag-grid-community";

import { useStore } from '@/stores/master/vessels/useStore'
import { Data } from '@/stores/master/vessels/model';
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

    return (
        <Dialog open={open} onOpenChange={close}>
            <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
                <DialogHeader className='sticky top-0 bg-background pt-6 pb-2 border-b'>
                    <DialogTitle>Master Vessel</DialogTitle>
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
                        <Label htmlFor="int_code" className="text-right">
                            International Code
                        </Label>
                        <Input
                            id="int_code"
                            className="col-span-3"
                            value={mutatedData.code}
                            onChange={(e) => setMutatedData({ ...mutatedData, code: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                        <Label htmlFor="vessel_name" className="text-right">
                            Name
                        </Label>
                        <Input
                            id="vessel_name"
                            className="col-span-3"
                            value={mutatedData.vesselName}
                            onChange={(e) => setMutatedData({ ...mutatedData, vesselName: e.target.value })}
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
    const [limit, setLimit] = useState(100)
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
        { field: "id", headerName: 'Code', cellStyle: { textAlign: 'center' }, valueFormatter: p => p.value.toString().padStart(6, '0') },
        { field: "code", headerName: 'IntCode' },
        { field: "vesselName", headerName: 'Vessel Name' },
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
                <h1 className="text-2xl font-bold">Master Vessel</h1>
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
                open={modalType === 'create' || (modalType === 'edit' && selectedData?.vesselName != null && 'vesselName' in selectedData)}
                close={closeModal}
                save={handleSaveModal}
                data={selectedData}
            />
            <ModalConfirmation open={modalType === 'delete' && selectedData?.vesselName != null && 'id' in selectedData} close={closeModal} save={handleDelete} />
            <ModalNotification
                open={(modalType === 'delete' || modalType === 'edit') && selectedData?.vesselName == null}
                close={closeModal} save={handleDelete}
            />
        </div>
    )
}
