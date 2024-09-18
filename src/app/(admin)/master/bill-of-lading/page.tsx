"use client";

import { useEffect, useState } from "react";
import { ColDef } from "ag-grid-community";

import { useStore } from "@/stores/master/billOfLadings/useStore";
import { Data } from "@/stores/master/billOfLadings/model";
import { dateFormat } from "@/lib/utils";

import Table from "@/components/layouts/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Cross2Icon, FilePlusIcon } from "@radix-ui/react-icons";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import ModalConfirmation from "@/components/widget/modal/modalConfirmation";
import ModalNotification from "@/components/widget/modal/modalNotification";
import useStoreData from "@/hooks/general/useStoreData";
import { toast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";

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
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
        <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b">
          <DialogTitle>Master Bill of Lading</DialogTitle>
          <DialogDescription className="mt-2">
            <Button
              onClick={() => save(mutatedData)}
              variant={"ghost"}
              size={"sm"}
              type="submit"
              className="hover:bg-gray-200"
            >
              <FilePlusIcon className="mr-2 h-4 w-4" />
              Save
            </Button>
            <Button
              onClick={close}
              variant={"ghost"}
              size={"sm"}
              className="hover:bg-gray-200"
            >
              <Cross2Icon className="mr-2 h-4 w-4" />
              Close
            </Button>
          </DialogDescription>
        </DialogHeader>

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
              Shipment By
            </Label>
            <RadioGroup
              className="flex"
              value={mutatedData.shipmentBy}
              onValueChange={(e) =>
                setMutatedData({ ...mutatedData, shipmentBy: e })
              }
            >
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
            <Label mandatory htmlFor="from_code" className="text-right">
              From Code
            </Label>
            <Input
              id="from_code"
              className="col-span-3"
              value={mutatedData.fromCode}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, fromCode: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory htmlFor="from_name" className="text-right">
              From Name
            </Label>
            <Input
              id="from_name"
              className="col-span-3"
              value={mutatedData.fromName}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, fromName: e.target.value })
              }
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function BillOfLadingPage() {
  const store = useStore();
  const {
    data: dataStore,
    pagination,
    loadData,
    customPagination,
    setCustomPagination,
  } = useStoreData(store);

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    {
      field: "id",
      headerName: "billNo",
      valueFormatter: (p) => p.value.toString().padStart(6, "0"),
    },
    { field: "shipmentBy", headerName: "Shipment By" },
    { field: "fromCode", headerName: "From" },
    { field: "fromName", headerName: "BL Name" },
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

  const handleSaveModal = async (data: Data) => {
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
        <h1 className="text-2xl font-bold">Master Bill of Lading</h1>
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
            selectedData?.fromName != null &&
            "fromName" in selectedData)
        }
        close={closeModal}
        save={handleSaveModal}
        data={selectedData}
      />
      <ModalConfirmation
        open={
          modalType === "delete" &&
          selectedData?.fromName != null &&
          "id" in selectedData
        }
        close={closeModal}
        save={handleDelete}
      />
      <ModalNotification
        open={
          (modalType === "delete" || modalType === "edit") &&
          selectedData?.fromName == null
        }
        close={closeModal}
        save={handleDelete}
      />
      <Toaster />
    </div>
  );
}
