"use client";

import { useEffect, useState } from "react";
import { ColDef } from "ag-grid-community";

import { useStore } from "@/stores/master/airports/useStore";
import { Data } from "@/stores/master/airports/model";
import { dateFormat } from "@/lib/utils";
import { useStore as useStoreCities } from "@/stores/master/cities/useStore";
import { Data as DataCities } from "@/stores/master/cities/model";

import Table from "@/components/layouts/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Cross2Icon, FilePlusIcon } from "@radix-ui/react-icons";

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
  const citiesStore = useStoreCities();
  const {
    data: citiesData,
    pagination: citiesPagination,
    setCustomPagination,
    customPagination,
  } = useStoreData(citiesStore);

  const [mutatedData, setMutatedData] = useState(new Data());
  useEffect(() => {
    setMutatedData({ ...data });
  }, [data]);

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    {
      field: "internationalCode",
      headerName: "Int. City",
      cellStyle: { textAlign: "center" },
    },
    { field: "name", headerName: "City Name" },
  ]);

  const [cityModal, setCityModal] = useState(false);
  const setCitySelected = (city: DataCities) => {
    if (city && city.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        city,
      });
      setCityModal(false);
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
        <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b">
          <DialogTitle>Master Airport</DialogTitle>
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
              International Code
            </Label>
            <Input
              id="int-name"
              className="col-span-3"
              value={mutatedData.airportCode}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, airportCode: e.target.value })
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
              value={mutatedData.airportName}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, airportName: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory htmlFor="city" className="text-right">
              City
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="city_code"
                className="w-16"
                disabled
                value={mutatedData.city?.internationalCode}
              />
              <Dialog open={cityModal} onOpenChange={setCityModal}>
                <DialogTrigger>
                  <Button variant={"outline"}>:</Button>
                </DialogTrigger>
                <DialogContent>
                  <div className="mb-2 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Country</h1>
                  </div>
                  <Table
                    rowData={citiesData}
                    columnDefs={columnDefs}
                    dataOnly
                    setRowSelection={setCitySelected}
                    limit={citiesPagination.limit}
                    setLimit={citiesPagination.setLimit}
                    currentPage={citiesPagination.currentPage}
                    totalData={citiesPagination.totalData}
                    totalPages={citiesPagination.totalPages}
                    setPage={citiesPagination.setPage}
                    addCustomPagination={(data) => {
                      setCustomPagination({ ...customPagination, ...data });
                    }}
                  />
                </DialogContent>
              </Dialog>
              <Input
                id="city_name"
                className="flex-1"
                disabled
                value={mutatedData.city?.name}
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              Country
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="coutry_code"
                className="w-16"
                disabled
                value={mutatedData.city?.country?.internationalCode}
              />
              <Input
                id="coutry_name"
                className="flex-1"
                disabled
                value={mutatedData.city?.country?.name}
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              Continent
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="continent_code"
                className="w-16"
                disabled
                value={mutatedData.city?.country?.continent?.code}
              />
              <Input
                id="continent_name"
                className="flex-1"
                disabled
                value={mutatedData.city?.country?.continent?.name}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function AirlinePort() {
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
    },
    {
      field: "id",
      headerName: "Code",
      cellStyle: { textAlign: "center" },
      valueFormatter: (p) => p.value.toString().padStart(6, "0"),
    },
    { field: "airportName", headerName: "Airport Name" },
    { field: "airportCode", headerName: "Int. Code" },
    { field: "city.name", headerName: "City" },
    { field: "city.country.name", headerName: "Country" },
    { field: "city.country.continent.name", headerName: "Continent" },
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
        <h1 className="text-2xl font-bold">Master Airport</h1>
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
            selectedData?.airportName != null &&
            "airportName" in selectedData)
        }
        close={closeModal}
        save={handleSaveModal}
        data={selectedData}
      />
      <ModalConfirmation
        open={
          modalType === "delete" &&
          selectedData?.airportName != null &&
          "id" in selectedData
        }
        close={closeModal}
        save={handleDelete}
      />
      <ModalNotification
        open={
          (modalType === "delete" || modalType === "edit") &&
          selectedData?.airportName == null
        }
        close={closeModal}
        save={handleDelete}
      />
      <Toaster />
    </div>
  );
}
