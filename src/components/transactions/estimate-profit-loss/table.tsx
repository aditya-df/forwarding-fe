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

import { useTable } from "@/hooks/transaction/estimate-profit-loss/use-estimate-profit-loss";
import { Button } from "@/components/ui/button";

import { IoReturnUpBack } from "react-icons/io5";
import { IoMdPrint } from "react-icons/io";
import { Cross2Icon, Pencil1Icon, PlusIcon } from "@radix-ui/react-icons";
import { Check } from "lucide-react";

export default function ShipmentOrderTable() {
  const {
    data,
    columnDefs,
    pagination,
    customPagination,
    setCustomPagination,
    loadData,
    openDetailPage,

    addNewEPL,
    selectedData,
    setSelectedData,

    modalType,
    setModalType,
    closeModal,

    handleDelete,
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
            action: addNewEPL,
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
            key: "undelete",
            icon: IoReturnUpBack,
            label: "Un-Delete",
            action: () => openDetailPage(selectedData.id),
            position: 4,
          },
          {
            key: "print",
            icon: IoMdPrint,
            label: "Print EPL",
            action: () => openDetailPage(selectedData.id),
            position: 5,
          },
          {
            key: "approve",
            icon: Check,
            label: "Approve",
            action: () => openDetailPage(selectedData.id),
            position: 6,
          },
          {
            key: "unapprove",
            icon: Cross2Icon,
            label: "Un-Approve",
            action: () => openDetailPage(selectedData.id),
            position: 7,
          },
        ]}
        reload={loadData}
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
        addCustomPagination={(data) => {
          setCustomPagination({ ...customPagination, ...data });
        }}
      />

      <ModalConfirmation
        open={
          modalType === "delete" &&
          selectedData?.id != null &&
          "id" in selectedData
        }
        close={closeModal}
        save={handleDelete}
      />
      <ModalNotification
        open={
          (modalType === "delete" || modalType === "edit") &&
          selectedData?.id == null
        }
        close={closeModal}
      />
    </>
  );
}
