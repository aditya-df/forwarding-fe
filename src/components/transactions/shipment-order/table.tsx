'use client'
import Table from "@/components/layouts/table"

import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectItem, SelectContent } from "@/components/ui/select";
import ModalConfirmation from '@/components/widget/modal/modalConfirmation';
import ModalNotification from '@/components/widget/modal/modalNotification';
import ModalCreate from './modalCreate'
import ModalFind from './modalFind'

import { useTable } from "@/hooks/transaction/shipment-order/use-shipment-order"

export default function ShipmentOrderTable() {
    const {
        data,
        columnDefs,
        pagination,
        loadData,
        find,
        selectedData,
        setSelectedData,

        modalType,
        setModalType,
        closeModal,

        handleDelete,
        handleSaveModal,
        openEditPage
    } = useTable()

    return (
        <>
            <Table
                rowData={data}
                columnDefs={columnDefs}
                loading={pagination.loading}
                reload={loadData}
                find={find}
                edit={openEditPage}
                setModalType={setModalType}
                setRowSelection={setSelectedData}

                limit={pagination.limit}
                setLimit={pagination.setLimit}
                currentPage={pagination.currentPage}
                totalData={pagination.totalData}
                totalPages={pagination.totalPages}
                setPage={pagination.setPage}

                rightSection={
                    <div className="flex items-center gap-x-2">
                        <Label htmlFor="initial-company" className="text-right">
                            Job :
                        </Label>
                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Job Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Sea Export</SelectItem>
                                <SelectItem value="light">Sea Import</SelectItem>
                                <SelectItem value="light">Air Export</SelectItem>
                                <SelectItem value="light">Air Import</SelectItem>
                                <SelectItem value="light">PPJK Sea Export</SelectItem>
                                <SelectItem value="light">PPJK Sea Import</SelectItem>
                                <SelectItem value="light">PPJK Air Export</SelectItem>
                                <SelectItem value="light">Domestic</SelectItem>
                                <SelectItem value="light">Trucking</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                }
            />

            <ModalFind
                open={modalType === 'find'}
                close={closeModal}
                save={handleSaveModal}
                data={selectedData}
            />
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
        </>
    )
}