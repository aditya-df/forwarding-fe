"use client";
import Table from "@/components/layouts/table";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";
import ModalConfirmation from "@/components/widget/modal/modalConfirmation";
import ModalNotification from "@/components/widget/modal/modalNotification";
import ModalFind from "./modalFind";
import PR from "@/components/pdf/payment-request/pr";

import { useTable } from "@/hooks/transaction/payment-request/use-payment-request";
import Modal from "@/components/widget/modal/modal";
import { Check, Folder, PlusIcon, Undo } from "lucide-react";
import { Cross2Icon, Pencil1Icon } from "@radix-ui/react-icons";
import { IoMdPrint } from "react-icons/io";

export default function ShipmentOrderTable() {
  const {
    data,
    columnDefs,
    pagination,
    customPagination,
    setCustomPagination,
    loadData,
    selectedData,
    setSelectedData,

    addNewPR,
    openDetailPage,

    modalType,
    setModalType,
    closeModal,

    handleDelete,
    generatePDF,
  } = useTable();

  return (
    <>
      <Table
        rowData={data}
        columnDefs={columnDefs}
        loading={pagination.loading}
        buttons={[
          {
            key: "create",
            icon: PlusIcon,
            label: "Add New",
            action: addNewPR,
            position: 1,
          },
          {
            key: "edit",
            icon: Pencil1Icon,
            label: "Edit Data",
            action: () => openDetailPage(selectedData.id),
            position: 2,
          },
          {
            key: "print",
            icon: IoMdPrint,
            label: "Print",
            action: () => generatePDF("pr-print"),
            position: 4,
          },
          {
            key: "approveOpMgr",
            icon: Check,
            label: "Approve Op Mgr",
            action: () => openDetailPage(selectedData.id),
            position: 6,
          },
          {
            key: "unapprovalByOpMgr",
            icon: Undo,
            label: "Un-Approval Op Mgr",
            action: () => openDetailPage(selectedData.id),
            position: 7,
          },
          {
            key: "approveGeneralMgr",
            icon: Check,
            label: "Approve General Mgr",
            action: () => openDetailPage(selectedData.id),
            position: 8,
          },
          {
            key: "unapprovalByGeneralMgr",
            icon: Undo,
            label: "Un-Approval General Mgr",
            action: () => openDetailPage(selectedData.id),
            position: 9,
          },
        ]}
        reload={loadData}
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
        limit={pagination.limit}
        setLimit={pagination.setLimit}
        currentPage={pagination.currentPage}
        totalData={pagination.totalData}
        totalPages={pagination.totalPages}
        setPage={pagination.setPage}
        addCustomPagination={(data) => {
          setCustomPagination({ ...customPagination, ...data });
        }}
      />

      <ModalFind
        open={modalType === "find"}
        close={closeModal}
        save={loadData}
        data={selectedData}
      />
      <Modal
        title="Edit Data"
        open={modalType === "edit"}
        close={closeModal}
      >
        <div className="grid py-4">
          <p>Payment Request has been Printed !</p>
          <p>Edit will make Contra and New Payment Request Automatically !</p>
        </div>
      </Modal>
      <ModalConfirmation
        open={
          modalType === "delete" &&
          selectedData?.airlineName != null &&
          "id" in selectedData
        }
        close={closeModal}
        save={handleDelete}
      />
      <ModalNotification
        open={modalType === "delete" && selectedData?.airlineName == null}
        close={closeModal}
        save={handleDelete}
      />

      <div className="hidden print:block">
        <PR />
      </div>
    </>
  );
}
