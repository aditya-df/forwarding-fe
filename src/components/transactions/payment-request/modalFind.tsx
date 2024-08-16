'use client'
import { useState, useEffect } from 'react'
import { ColDef } from 'ag-grid-community';

import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Modal from '@/components/widget/modal/modal'
import ModalTable from '@/components/widget/modal/modalTable';
import { Input } from '@/components/ui/input'

import { Data } from '@/stores/master/airlines/model';

import { dateFormat } from '@/lib/utils';
import { useTable } from '@/hooks/transaction/shipment-order/use-shipment-order';
import { Checkbox } from '@/components/ui/checkbox';
import TableComponent from '@/components/layouts/table';

export default function ModalFind({ open, close, save }: any) {
    const {
        data,
        columnDefs,
        loading,
        reload,
        find,
        selectedData,
        setSelectedData,

        modalType,
        setModalType,
        closeModal,

        handleDelete,
        handleSaveModal
    } = useTable()

    const [mutatedData, setMutatedData] = useState(new Data())
    // useEffect(() => {
    //     setMutatedData({ ...data })
    // }, [data])

    const [column, setColumn] = useState<ColDef[]>([
        { field: "airportName", headerName: 'Shipment' },
        { field: "airportName", headerName: 'Container' },
        { field: "airportCode", headerName: 'Vessel / Flight' },
        { field: "city", headerName: 'ETD / ETA' },
    ])
    // const [selectedData, setSelectedData] = useState<any>()
    // const find = () => {
    //     console.log(selectedData)
    // }


    return (
        <Modal
            title="Find Shipment Order"
            open={open}
            contentClassName='min-w-[80vw]'
            find={find}
            edit={find}
            report={find}
            reportExcel={find}
            close={close}
            appendContent={
                <>
                    <div className='grid grid-cols-2 gap-x-6 p-2 border'>
                        <div className="grid gap-y-2 row-span-2">
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name">
                                    Container No.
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
                                    Feeder Vessel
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
                                    Ref. Sl Shipper/ PEB / PIB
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
                                    Range ETD / ETA
                                </Label>
                                <div className='flex items-center gap-x-2'>
                                    <Checkbox id="agent" />
                                    <label
                                        htmlFor="agent"
                                        className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        All
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="grid gap-y-2">
                            <div className="grid grid-cols-4 gap-x-2">
                                <Label htmlFor="int-name">
                                    MBL / MAWB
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
                                    HBL/ HAVVB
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
                </>
            }
        >
            <TableComponent
                columnDefs={column}
                loading={false}
            />
        </Modal>
    )
}