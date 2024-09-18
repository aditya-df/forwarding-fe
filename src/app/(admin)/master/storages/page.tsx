"use client";

import { useEffect, useState } from "react";
import { ColDef } from "ag-grid-community";

import { useStore } from "@/stores/master/storages/useStore";
import { Data } from "@/stores/master/storages/model";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
class Description {
  id?: number;
  description!: string;
}

function ModalCreate({ open, save, close, data }: modal) {
  const [mutatedData, setMutatedData] = useState(new Data());
  useEffect(() => {
    setMutatedData({ ...data });
    if (data?.rangeDescription != null) {
      setRangeDescription(JSON.parse(data.rangeDescription));
    } else {
      setRangeDescription([]);
    }
  }, [data]);

  const [rangeDescription, setRangeDescription] = useState<Description[]>([]);
  const [selectedDescription, setSelectedDescription] = useState<Description>();
  const [descriptionColumn, setDescriptionColumn] = useState<ColDef[]>([
    { field: "description", headerName: "Description" },
  ]);

  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };
  useEffect(() => {
    if (modalType === "create") {
      setSelectedDescription(new Description());
    }
  }, [modalType]);

  const handleSaveModalDescription = (data: Description) => {
    if (modalType === "edit") {
      setRangeDescription(
        rangeDescription.map((item: Description) => {
          if (item.id === data.id) {
            return { ...item, description: data.description };
          }
          return item;
        })
      );
    } else {
      setRangeDescription([
        ...rangeDescription,
        { ...data, id: rangeDescription.length + 1 },
      ]);
    }
    closeModal();
    setSelectedDescription(new Description());
  };
  const handleDeleteDescription = () => {
    if (selectedDescription?.id) {
      setRangeDescription(
        rangeDescription.filter(
          (item: Description) => item.id !== selectedDescription.id
        )
      );
      closeModal();
      setSelectedDescription(new Description());
    }
  };
  useEffect(() => {
    setMutatedData({
      ...mutatedData,
      rangeDescription: JSON.stringify(rangeDescription),
    });
  }, [rangeDescription]);

  return (
    <>
      <Dialog open={open}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
          <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b">
            <DialogTitle>Master Storage</DialogTitle>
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
              <Label mandatory htmlFor="code" className="text-right">
                Name
              </Label>
              <Input
                id="code"
                className="col-span-3"
                value={mutatedData.name}
                onChange={(e) =>
                  setMutatedData({
                    ...mutatedData,
                    name: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-4 gap-4 items-center">
              <Label mandatory htmlFor="initial-company" className="text-right">
                Shipment Status
              </Label>
              <Select
                value={mutatedData.shipmentStatus}
                onValueChange={(value) =>
                  setMutatedData({ ...mutatedData, shipmentStatus: value })
                }
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Shipment Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Freehand">Freehand</SelectItem>
                  <SelectItem value="Nominate">Nominate</SelectItem>
                  <SelectItem value="Corporate">Corporate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Table
              rowData={rangeDescription}
              columnDefs={descriptionColumn}
              setModalType={setModalType}
              setRowSelection={setSelectedDescription}
              dataOnly
            />

            <div className="flex gap-x-2">
              <Button
                size={"sm"}
                className="bg-green-500 hover:bg-green-600"
                onClick={() => setModalType("create")}
              >
                Add
              </Button>
              <Button
                size={"sm"}
                className="bg-green-500 hover:bg-green-600"
                onClick={() => setModalType("edit")}
              >
                Edit
              </Button>
              <Button
                size={"sm"}
                className="bg-green-500 hover:bg-green-600"
                onClick={() => setModalType("delete")}
              >
                Delete
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ModalCreateDescription
        open={
          modalType === "create" ||
          (modalType === "edit" &&
            selectedDescription?.description != null &&
            "description" in selectedDescription)
        }
        close={closeModal}
        save={handleSaveModalDescription}
        data={selectedDescription}
      />
      <ModalConfirmation
        open={
          modalType === "delete" &&
          selectedDescription?.description != null &&
          "description" in selectedDescription
        }
        close={closeModal}
        save={handleDeleteDescription}
      />
      <ModalNotification
        open={
          (modalType === "delete" || modalType === "edit") &&
          selectedDescription?.description == null
        }
        close={closeModal}
        save={handleDeleteDescription}
      />
    </>
  );
}

function ModalCreateDescription({ open, save, close, data }: modal) {
  const [mutatedData, setMutatedData] = useState(new Description());
  useEffect(() => {
    setMutatedData({ ...data });
  }, [data]);

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
        <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b">
          <DialogTitle>Description</DialogTitle>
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
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Input
              id="description"
              className="col-span-3"
              value={mutatedData.description}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, description: e.target.value })
              }
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function StoragePage() {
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
      field: "isDeleted",
      headerName: "del",
      width: 100,
      cellDataType: "text",
      valueFormatter: (params) => (params.value ? "X" : ""),
    },
    { field: "name", headerName: "Name" },
    {
      field: "shipmentStatus",
      headerName: "Shipment Status",
      initialWidth: 150,
    },
    {
      field: "rangeDescription",
      headerName: "Ranged Description",
      valueFormatter: (p) =>
        JSON.parse(p.value)
          .map((i: Description) => i.description)
          .join(", "),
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
        <h1 className="text-2xl font-bold">Master Storage</h1>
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
            selectedData?.name != null &&
            "name" in selectedData)
        }
        close={closeModal}
        save={handleSaveModal}
        data={selectedData}
      />
      <ModalConfirmation
        open={
          modalType === "delete" &&
          selectedData?.name != null &&
          "id" in selectedData
        }
        close={closeModal}
        save={handleDelete}
      />
      <ModalNotification
        open={
          (modalType === "delete" || modalType === "edit") &&
          selectedData?.name == null
        }
        close={closeModal}
        save={handleDelete}
      />
      <Toaster />
    </div>
  );
}
