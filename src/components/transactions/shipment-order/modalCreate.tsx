'use client'
import { useState, useEffect } from 'react'
import { ColDef } from 'ag-grid-community';

import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Modal from '@/components/widget/modal/modal'
import ModalTable from '@/components/widget/modal/modalTable';
import { Input } from '@/components/ui/input'

import { Data } from '@/stores/master/airlines/model';

import { useStore as useStoreBookingConfirmation } from '@/stores/transactions/booking-confirmation/useStore'
import { Data as DataBookingConfirmation } from '@/stores/transactions/booking-confirmation/model'
import { Data as DataShipmentOrder } from '@/stores/transactions/shipment-order/model'

import { dateFormat } from '@/lib/utils';

export default function ModalCreate({ open, close, save, data }: any) {
    const bookingConfirmationStore = useStoreBookingConfirmation()
    const { data: bookingConfirmationData } = bookingConfirmationStore;

    const [mutatedData, setMutatedData] = useState(new Data())
    const [selectedData, setSelectedData] = useState<DataBookingConfirmation>()
    useEffect(() => {
        bookingConfirmationStore.getList({ limit: 100, page: 1 })
    }, [])
    useEffect(() => {
        setMutatedData({ ...data })
    }, [data])
    useEffect(() => {
        if (!open)
            setSelectedData(new DataBookingConfirmation)
    }, [open])

    const [openModal, setOpenModal] = useState(false)

    const [column, setColumn] = useState<ColDef[]>([
        { field: "bookingNumber", headerName: 'Booking No' },
        { field: "createdAt", headerName: 'Booking Date', valueFormatter: p => dateFormat(p.value) },
        { field: "customer.name", headerName: 'Customer Name' },
        { field: "customerPic", headerName: 'PIC' },
        { field: "bookingConfirmationDetail.receipt.name", headerName: 'Receipt Place' },
        { field: "bookingConfirmationDetail.delivery.name", headerName: 'Delivery Place' },
    ])

    const setBookingConfirmation = (bookingConfirmation: DataBookingConfirmation) => {
        if (bookingConfirmation && bookingConfirmation.id !== undefined) {
            setOpenModal(false);
            setSelectedData(bookingConfirmation)
        }
    };

    const handleSave = () => {
        if (selectedData) {
            save(selectedData)
        }
    }

    return (
        <Modal
            title="New Shipment Order"
            open={open}
            close={close}
            save={handleSave}
            contentClassName='min-w-[800px]'
        >
            <div className='p-2 border grid gap-y-2'>
                <div className="grid grid-cols-5 gap-x-2">
                    <Label htmlFor="int-name" className="col-span-2">
                        Booking Confirmation No.
                    </Label>
                    <Input
                        id="int-name"
                        className="col-span-2"
                        value={selectedData?.bookingNumber}
                        disabled
                    />
                    <ModalTable
                        title="List Booking Confirmation"
                        trigger=':'
                        contentClassName='min-w-[700px]'
                        open={openModal}
                        onOpenChange={setOpenModal}
                        columnDefs={column}
                        rowData={bookingConfirmationData}
                        setRowSelection={setBookingConfirmation}
                        dataOnly
                        loading={false}
                    />
                </div>
                <div className="grid grid-cols-5 gap-x-2">
                    <Label htmlFor="int-name" className="col-span-2">
                        Booking Date
                    </Label>
                    <Input
                        id="int-name"
                        className="col-span-2"
                        value={selectedData?.bookingDate}
                        disabled
                    />
                </div>
                <div className="grid grid-cols-5 gap-x-2">
                    <Label htmlFor="int-name" className="col-span-2">
                        Customer Name
                    </Label>
                    <Input
                        id="int-name"
                        className="col-span-2"
                        value={selectedData?.customer?.name}
                        disabled
                    />
                </div>
                <div className="grid grid-cols-5 gap-x-2">
                    <Label htmlFor="int-name" className="col-span-2">
                        PIC Name
                    </Label>
                    <Input
                        id="int-name"
                        className="col-span-2"
                        value={selectedData?.customerPic}
                        disabled
                    />
                </div>
                <div className="grid grid-cols-5 gap-x-2">
                    <Label htmlFor="int-name" className="col-span-2">
                        Receipt Place
                    </Label>
                    <Input
                        id="int-name"
                        className="col-span-2"
                        value={selectedData?.bookingConfirmationDetail?.receipt?.name}
                        disabled
                    />
                </div>
                <div className="grid grid-cols-5 gap-x-2">
                    <Label htmlFor="int-name" className="col-span-2">
                        Delivery Place
                    </Label>
                    <Input
                        id="int-name"
                        className="col-span-2"
                        value={selectedData?.bookingConfirmationDetail?.delivery?.name}
                        disabled
                    />
                </div>
                <div className="grid grid-cols-5 gap-x-2">
                    <Label htmlFor="int-name" className="col-span-2">
                        Create Automatically EPL, Based On Booking Conf.
                    </Label>
                    <RadioGroup defaultValue="option-one" className="col-span-3 grid grid-cols-3 gap-x-4 gap-y-3 p-2 border">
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
            </div>
        </Modal>
    )
}