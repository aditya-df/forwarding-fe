"use client";

import { useEffect, useState } from "react";
import { ColDef } from "ag-grid-community";

import { useStore } from "@/stores/master/companies/useStore";
import { dateFormat } from "@/lib/utils";
import { Data } from "@/stores/master/companies/model";
import { useStore as useStoreCity } from "@/stores/master/cities/useStore";
import { Data as DataCity } from "@/stores/master/cities/model";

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
import { Textarea } from "@/components/ui/textarea";
import TitleContainer from "@/components/layouts/TitledContainer";
import useStoreData from "@/hooks/general/useStoreData";
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { NumericFormat } from "react-number-format";

interface modal {
  open: boolean;
  save: (data: any) => void;
  close: () => void;
  data?: any;
}
function ModalCreate({ open, save, close, data }: modal) {
  const citiesStore = useStoreCity();
  const {
    data: citiesData,
    pagination: citiesPagination,
    customPagination,
    setCustomPagination,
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
  const setCitySelected = (city: DataCity) => {
    if (city && city.id !== undefined) {
      setCityModal(false);
      setMutatedData({ ...mutatedData, city });
    }
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
        <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b">
          <DialogTitle>Master Company</DialogTitle>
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
              value={mutatedData.id?.toString()?.padStart(6, "0")}
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="int-name" className="text-right">
              International Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="int-name"
              className="col-span-3"
              value={mutatedData.internationalName}
              onChange={(e) =>
                setMutatedData({
                  ...mutatedData,
                  internationalName: e.target.value,
                })
              }
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              Initial Company
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.initialName}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, initialName: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="name" className="text-right">
              Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              className="col-span-3"
              value={mutatedData.name}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, name: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="address" className="text-right">
              Address <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="address"
              className="col-span-3"
              value={mutatedData.address}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, address: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="postal_code" className="text-right">
              Postal Code <span className="text-red-500">*</span>
            </Label>
            <Input
              id="postal_code"
              className="col-span-3"
              value={mutatedData.postalCode}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, postalCode: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-x-4">
            <div className="grid grid-cols-4 gap-4 items-center">
              <Label htmlFor="phone" className="text-right">
                Phone
              </Label>
              <Input
                type="number"
                id="phone"
                className="col-span-3"
                value={mutatedData.phone}
                onChange={(e) =>
                  setMutatedData({ ...mutatedData, phone: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-4 gap-4 items-center">
              <Label htmlFor="fax" className="text-right">
                Fax
              </Label>
              <Input
                type="number"
                id="fax"
                className="col-span-3"
                value={mutatedData.fax}
                onChange={(e) =>
                  setMutatedData({ ...mutatedData, fax: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="email" className="text-right">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              className="col-span-3"
              value={mutatedData.email}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, email: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="email_cs" className="text-right">
              Email CS
            </Label>
            <Input
              id="email_cs"
              className="col-span-3"
              value={mutatedData.emailCs}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, emailCs: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              City <span className="text-red-500">*</span>
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="city_code"
                className="w-16"
                disabled
                value={mutatedData.city?.name}
              />
              <Dialog open={cityModal} onOpenChange={setCityModal}>
                <DialogTrigger>
                  <Button variant={"outline"}>:</Button>
                </DialogTrigger>
                <DialogContent>
                  <div className="mb-2 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">City</h1>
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
                id="continent_name"
                className="flex-1"
                value={mutatedData.city?.name}
                disabled
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="country" className="text-right">
              Country
            </Label>
            <Input
              disabled
              id="country"
              className="col-span-3"
              value={mutatedData.city?.country?.name}
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="continent" className="text-right">
              Continent
            </Label>
            <Input
              disabled
              id="continent"
              className="col-span-3"
              value={mutatedData.city?.country?.continent?.name}
            />
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="timezone" className="text-right">
              Timezone <span className="text-red-500">*</span>
            </Label>
            <Input
              id="timezone"
              className="col-span-3"
              value={mutatedData.timezone}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, timezone: e.target.value })
              }
            />
          </div>

          <TitleContainer title="Wajib Pajak">
            <div className="grid grid-cols-4 gap-4 items-center">
              <Label htmlFor="npwp" className="text-right">
                NPWP <span className="text-red-500">*</span>
              </Label>
              <NumericFormat
                value={mutatedData.npwp}
                customInput={Input}
                className="col-span-3"
                onValueChange={(values: any) =>
                  setMutatedData({ ...mutatedData, npwp: values.value })
                }
              />
            </div>
            <div className="grid grid-cols-4 gap-4 items-center">
              <Label htmlFor="nppkp" className="text-right">
                NPPKP
              </Label>
              <NumericFormat
                value={mutatedData.nppkp}
                customInput={Input}
                className="col-span-3"
                onValueChange={(values: any) =>
                  setMutatedData({ ...mutatedData, nppkp: values.value })
                }
              />
            </div>

            <div className="grid grid-cols-4 gap-4 items-center">
              <Label htmlFor="tax_name" className="text-right">
                Nama Wajib Pajak <span className="text-red-500">*</span>
              </Label>
              <Input
                id="tax_name"
                className="col-span-3"
                value={mutatedData.taxName}
                onChange={(e) =>
                  setMutatedData({ ...mutatedData, taxName: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-4 gap-4 items-center">
              <Label htmlFor="tax_address" className="text-right">
                Alamat Wajib Pajak <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="tax_address"
                className="col-span-3"
                value={mutatedData.taxAddress}
                onChange={(e) =>
                  setMutatedData({ ...mutatedData, taxAddress: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-4 gap-4 items-center">
              <Label htmlFor="tax_approval" className="text-right">
                Approval Wajib Pajak
              </Label>
              <Input
                id="tax_approval"
                className="col-span-3"
                value={mutatedData.taxApproval}
                onChange={(e) =>
                  setMutatedData({
                    ...mutatedData,
                    taxApproval: e.target.value,
                  })
                }
              />
            </div>
          </TitleContainer>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function CompaniesPage() {
  const { toast } = useToast();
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
    { field: "name", headerName: "Company" },
    { field: "phone", headerName: "Phone" },
    { field: "fax", headerName: "Fax" },
    { field: "email", headerName: "Email" },
    { field: "city.name", headerName: "City" },
    { field: "npwp", headerName: "NPWP" },
    { field: "taxApproval", headerName: "ApprovalWP" },
    {
      field: "createdAt",
      headerName: "Entry Date",
      valueFormatter: (p) => dateFormat(p.value),
    },
    { field: "timezone", headerName: "Timezone" },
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
    if (modalType === "create") {
      setSelectedData(new Data());
    }
  }, [modalType]);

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

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Master Company</h1>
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
