"use client";

import { useEffect, useState } from "react";
import { ColDef } from "ag-grid-community";

import { useStore } from "@/stores/master/airlines/useStore";
import { Data } from "@/stores/master/airlines/model";
import { dateFormat } from "@/lib/utils";

import Table from "@/components/layouts/table";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import ModalConfirmation from "@/components/widget/modal/modalConfirmation";
import ModalNotification from "@/components/widget/modal/modalNotification";
import Modal from "@/components/widget/modal/modal";
import useStoreData from "@/hooks/general/useStoreData";
import { Toaster } from "@/components/ui/toaster";
import { toast } from "@/components/ui/use-toast";

interface modal {
  open: boolean;
  save: (data: any) => void;
  close: () => void;
  data?: any;
}

function ModalCreate({ open, save, close, data }: modal) {
  const [mutatedData, setMutatedData] = useState(new Data());
  useEffect(() => {
    setMutatedData({ ...data });
  }, [data]);

  return (
    <Modal
      title="Master Airline"
      open={open}
      close={close}
      save={() => save(mutatedData)}
    >
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 gap-4 items-center">
          <Label htmlFor="code" className="text-right">
            Code
          </Label>
          <Input
            id="code"
            className="col-span-3"
            disabled
            value={mutatedData.id}
          />
        </div>
        <div className="grid grid-cols-4 gap-4 items-center">
          <Label mandatory htmlFor="int-name" className="text-right">
            International Code
          </Label>
          <Input
            id="int-name"
            className="col-span-3"
            value={mutatedData.airlineCode}
            onChange={(e) =>
              setMutatedData({ ...mutatedData, airlineCode: e.target.value })
            }
          />
        </div>
        <div className="grid grid-cols-4 gap-4 items-center">
          <Label mandatory htmlFor="initial-company" className="text-right">
            Name
          </Label>
          <Input
            id="initial-company"
            className="col-span-3"
            value={mutatedData.airlineName}
            onChange={(e) =>
              setMutatedData({ ...mutatedData, airlineName: e.target.value })
            }
          />
        </div>
      </div>
    </Modal>
  );
}

export default function AirlinePage() {
  const store = useStore();
  const {
    data: dataStore,
    pagination,
    loadData,
    setCustomPagination,
    customPagination,
  } = useStoreData(store);

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    {
      field: "isDeleted",
      headerName: "del",
      width: 100,
      cellDataType: "text",
      valueFormatter: (params) => (params.value ? "X" : ""),
    },
    {
      field: "id",
      headerName: "Code",
      cellStyle: { textAlign: "center" },
      valueFormatter: (p) => p.value.toString().padStart(6, "0"),
    },
    { field: "airlineCode", headerName: "Int" },
    { field: "airlineName", headerName: "Airline" },
    {
      field: "createdAt",
      headerName: "Entry Date",
      valueFormatter: (p) => dateFormat(p.value),
    },
  ]);

  const [selectedData, setSelectedData] = useState<Data>();
  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };

  const handleSaveModal = async (data: any) => {
    if (modalType === "edit") {
      await store.update(data);
    } else {
      await store.create(data);
    }

    if (!pagination.error) {
      closeModal();
      setSelectedData(new Data());
      loadData();
    }
  };
  const handleDelete = () => {
    if (selectedData?.id) {
      store.delete(selectedData.id);
      closeModal();
      setSelectedData(new Data());
    }
  };
  useEffect(() => {
    if (pagination.error) {
      const errorMessage = pagination.errorData.result.map((error: any) => {
        return error.messages.map((message: string) => {
          return message;
        });
      });
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        duration: 30000,
        description: (
          <ul className="list-disc list-inside">
            {errorMessage.flat().map((message: string, index: number) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        ),
      });
    }
  }, [pagination.error]);
  useEffect(() => {
    if (modalType === "create") {
      setSelectedData(new Data());
    }
  }, [modalType]);

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Master Airline</h1>
      </div>
      <div>
        <Table
          loading={pagination.loading}
          rowData={dataStore}
          columnDefs={columnDefs}
          setModalType={setModalType}
          reload={loadData}
          setRowSelection={setSelectedData}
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
      </div>

      <ModalCreate
        open={
          modalType === "create" ||
          (modalType === "edit" &&
            selectedData?.airlineName != null &&
            "airlineName" in selectedData)
        }
        close={closeModal}
        save={handleSaveModal}
        data={selectedData}
      />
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
        open={
          (modalType === "delete" || modalType === "edit") &&
          selectedData?.airlineName == null
        }
        close={closeModal}
        save={handleDelete}
      />
      <Toaster />
    </div>
  );
}
