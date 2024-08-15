'use client'
import Table from "@/components/layouts/table"

import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectItem, SelectContent } from "@/components/ui/select";
import ModalConfirmation from '@/components/widget/modal/modalConfirmation';
import ModalNotification from '@/components/widget/modal/modalNotification';
import ModalCreate from './modalCreate'
import ModalFind from './modalFind'

import { useTable } from "@/hooks/transaction/payment-request/use-payment-request"
import Modal from "@/components/widget/modal/modal";
import { Button } from "@/components/ui/button";
import { MdCancel } from "react-icons/md";
import { ViewGridIcon } from "@radix-ui/react-icons";

export default function ShipmentOrderTable() {
    const {
        data,
        columnDefs,
        loading,
        reload,
        selectedData,
        setSelectedData,

        modalType,
        setModalType,
        closeModal,

        handleDelete,
        handleSaveModal
    } = useTable()

    return (
        <>
            <Table
                rowData={data}
                columnDefs={columnDefs}
                loading={loading}
                reload={reload}
                print={reload}
                approvalByAccMgr={reload}
                openApprovalByAccMgr={reload}
                approvalGeneralPR={reload}
                approvalMKT={reload}
                setModalType={setModalType}
                setRowSelection={setSelectedData}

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
            <Modal
                title="Edit Data"
                open={modalType === 'edit'}
                viewOnly={closeModal}
                close={closeModal}
            >
                <div className="grid py-4">
                    <p>
                        Payment Request has been Printed !
                    </p>
                    <p>
                        Edit will make Contra and New Payment Request Automatically !
                    </p>
                </div>
            </Modal>
            <ModalConfirmation open={modalType === 'delete' && selectedData?.airlineName != null && 'id' in selectedData} close={closeModal} save={handleDelete} />
            <ModalNotification
                open={(modalType === 'delete') && selectedData?.airlineName == null}
                close={closeModal} save={handleDelete}
            />
        </>
    )
}