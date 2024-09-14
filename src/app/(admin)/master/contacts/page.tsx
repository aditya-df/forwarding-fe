"use client";

import { useEffect, useState } from "react";
import { ColDef } from "ag-grid-community";

import { useStore } from "@/stores/master/contacts/useStore";
import { Data } from "@/stores/master/contacts/model";
import { dateFormat, fetchData, formatCurrencyIDR } from "@/lib/utils";
import { useStore as useStoreCities } from "@/stores/master/cities/useStore";
import { Data as DataCities } from "@/stores/master/cities/model";
import { useStore as useStoreUsers } from "@/stores/master/users/useStore";
import { Data as DataUsers } from "@/stores/master/users/model";
import { useStore as useStoreGroups } from "@/stores/master/groups/useStore";
import { Data as DataGroups } from "@/stores/master/groups/model";
import { useStore as useStorePrinciples } from "@/stores/master/principles/useStore";
import { Data as DataPrinciples } from "@/stores/master/principles/model";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import ModalConfirmation from "@/components/widget/modal/modalConfirmation";
import ModalNotification from "@/components/widget/modal/modalNotification";
import ModalTable from "@/components/widget/modal/modalTable";
import useStoreData from "@/hooks/general/useStoreData";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";
import { NumericFormat } from "react-number-format";

interface modal {
  open: boolean;
  save: (data: any) => void;
  close: () => void;
  data?: any;
}
function ModalCreate({ open, save, close, data }: modal) {
  const {
    data: citiesData,
    pagination: citiesPagination,
    customPagination: citiesCustomPagination,
    setCustomPagination: citiesSetCustomPagination,
  } = useStoreData(useStoreCities());
  const {
    data: marketingData,
    pagination: marketingPagination,
    customPagination: marketingCustomPagination,
    setCustomPagination: marketingSetCustomPagination,
  } = useStoreData(useStoreUsers());
  const {
    data: groupsData,
    pagination: groupsPagination,
    customPagination: groupCustomPagination,
    setCustomPagination: groupSetCustomPagination,
  } = useStoreData(useStoreGroups());

  const principlesStore = useStorePrinciples();
  const { data: principlesData } = principlesStore;

  const [mutatedData, setMutatedData] = useState(new Data());
  useEffect(() => {
    principlesStore.getList({ page: 1, limit: 100 });
    setfilteredContactBank([]);
  }, []);
  useEffect(() => {
    setMutatedData({ ...data });
    setfilteredContactBank(
      data?.contactBanks?.filter((data: any) => !data.isDeleted)
    );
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
  const setCitySelected = (city: any) => {
    if (city && city.id !== undefined) {
      setCityModal(false);
      setMutatedData({
        ...mutatedData,
        city,
      });
    }
  };
  const [marketingColumn, setMarketingColumn] = useState<ColDef[]>([
    {
      field: "internationalCode",
      headerName: "Int. City",
      cellStyle: { textAlign: "center" },
    },
    { field: "name", headerName: "City Name" },
  ]);

  const [marketingModal, setMarketingModal] = useState(false);
  const setMarketingSelected = (marketingUser: DataUsers) => {
    if (marketingUser && marketingUser.id !== undefined) {
      setMarketingModal(false);
      setMutatedData({
        ...mutatedData,
        marketingUser,
      });
    }
  };
  const [groupColumn, setGroupColumn] = useState<ColDef[]>([
    {
      field: "code",
      headerName: "Code",
      cellStyle: { textAlign: "center" },
    },
    { field: "groupName", headerName: "Group Name" },
  ]);

  const [groupModal, setGroupModal] = useState(false);
  const setGroupSelected = (group: DataGroups) => {
    if (group && group.id !== undefined) {
      setGroupModal(false);
      setMutatedData({
        ...mutatedData,
        group,
      });
    }
  };

  const [principleColumn, setPrincipleColumn] = useState<ColDef[]>([
    { field: "name", headerName: "Name" },
  ]);
  const [selectedPrinciple, setSelectedPrinciple] = useState<DataPrinciples>();
  const addJob = () => {
    if (Array.isArray(mutatedData.principles)) {
      setMutatedData({
        ...mutatedData,
        principles: [...mutatedData.principles, selectedPrinciple],
      });
    } else {
      setMutatedData({
        ...mutatedData,
        principles: [selectedPrinciple],
      });
    }
    setSelectedPrinciple(new DataPrinciples());
  };
  const deleteJob = () => {
    if (Array.isArray(mutatedData.principles)) {
      setMutatedData({
        ...mutatedData,
        principles: mutatedData.principles.filter(
          (j) => j.code !== selectedPrinciple?.code
        ),
      });
    }
    setSelectedPrinciple(new DataPrinciples());
  };

  const [bankName, setBankName] = useState("");
  const [accountNo, setAccountNo] = useState("");
  const [accountName, setAccountName] = useState("");
  const [contactBankColumns, setContactBankColumns] = useState<ColDef[]>([
    {
      field: "accountNo",
      headerName: "Account No",
      cellStyle: { textAlign: "center" },
    },
    { field: "bankName", headerName: "Account Bank Name" },
    { field: "accountName", headerName: "Account Name" },
  ]);

  const [selectedContactBank, setSelectedContactBank] = useState<any>("");
  const [filteredContactBank, setfilteredContactBank] = useState<
    {
      accountNo: string;
      accountName: string;
      bankName: string;
      isDeleted: boolean;
    }[]
  >([]);
  const addContactBank = () => {
    const bankObject = {
      accountNo,
      accountName,
      bankName,
      isDeleted: false,
    };
    if (Array.isArray(mutatedData.contactBanks)) {
      setMutatedData({
        ...mutatedData,
        contactBanks: [...mutatedData.contactBanks, bankObject],
      });

      setfilteredContactBank([...filteredContactBank, bankObject]);
    } else {
      setMutatedData({
        ...mutatedData,
        contactBanks: [bankObject],
      });

      setfilteredContactBank([bankObject]);
    }
    setBankName("");
    setAccountNo("");
    setAccountName("");
  };

  const deleteContactBank = () => {
    if (Array.isArray(mutatedData.contactBanks)) {
      setMutatedData({
        ...mutatedData,
        contactBanks: mutatedData.contactBanks.map((bank) => {
          if (bank.id === selectedContactBank.id) {
            return { ...bank, isDeleted: true };
          } else {
            return bank;
          }
        }),
      });
      setfilteredContactBank(
        filteredContactBank.filter(
          (bank: any) => bank.id !== selectedContactBank.id
        )
      );
    }
  };

  const handleCreditTermIdr = (idrValue: string) => {
    setMutatedData({
      ...mutatedData,
      creditTermIDR: idrValue,
    });
  };

  const handleCreditTermUsd = (usdValue: string) => {
    setMutatedData({
      ...mutatedData,
      creditTermUSD: usdValue,
    });
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
        <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b z-10">
          <DialogTitle>Master Contact</DialogTitle>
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
            <Label htmlFor="int-name" className="text-right">
              Co Status <span className="text-red-500">*</span>
            </Label>
            <RadioGroup
              value={mutatedData.contactStatus}
              onValueChange={(e) =>
                setMutatedData({ ...mutatedData, contactStatus: e })
              }
              className="flex col-span-3"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="PT" id="c1" />
                <Label htmlFor="c1">PT</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="CV" id="c2" />
                <Label htmlFor="c2">CV</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Other" id="c3" />
                <Label htmlFor="c3">Other</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="int-name" className="text-right">
              Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="int-name"
              className="col-span-3"
              value={mutatedData.name}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, name: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              Address <span className="text-red-500">*</span>
            </Label>
            <Textarea
              placeholder="Type address here."
              className="col-span-3"
              value={
                Array.isArray(mutatedData?.contactAddress)
                  ? mutatedData?.contactAddress[0]?.address
                  : ""
              }
              onChange={(e) =>
                setMutatedData({
                  ...mutatedData,
                  contactAddress: [{ address: e.target.value }],
                })
              }
            />
          </div>
          {/* <div className="grid grid-cols-4">
            <Button
              size={"sm"}
              className="bg-green-500 hover:bg-green-600 col-start-2"
            >
              Multi Addreses
            </Button>
          </div> */}
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              Contact <span className="text-red-500">*</span>
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.contact}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, contact: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              Postal Code <span className="text-red-500">*</span>
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.postalCode}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, postalCode: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="int-name" className="text-right">
              Shipment Status <span className="text-red-500">*</span>
            </Label>
            <RadioGroup
              className="flex col-span-3"
              value={mutatedData.shipmentStatus}
              onValueChange={(e) =>
                setMutatedData({ ...mutatedData, shipmentStatus: e })
              }
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Freehand" id="s1" />
                <Label htmlFor="s1">Freehand</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Nominatee" id="s2" />
                <Label htmlFor="s2">Nominate</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Corporate" id="s3" />
                <Label htmlFor="s3">Corporate</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              Phone
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.phone}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, phone: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              Fax
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.fax}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, fax: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              NPWP <span className="text-red-500">*</span>
            </Label>
            <Input
              type="number"
              id="initial-company"
              className="col-span-3"
              value={mutatedData.npwp}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, npwp: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              NPPKP
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.nppkp}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, nppkp: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              NIB <span className="text-red-500">*</span>
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.nik}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, nik: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              Email
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.email}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, email: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              PIC Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.picName}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, picName: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              PIC Phone <span className="text-red-500">*</span>
            </Label>
            <Input
              type="number"
              id="initial-company"
              className="col-span-3"
              value={mutatedData.picPhone}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, picPhone: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="initial-company" className="text-right">
              PIC Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="initial-company"
              className="col-span-3"
              value={mutatedData.picEmail}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, picEmail: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              City <span className="text-red-500">*</span>
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="continent_code"
                className="w-16"
                disabled
                value={mutatedData.city?.internationalCode}
              />
              <ModalTable
                title="City"
                loading={false}
                trigger={":"}
                open={cityModal}
                onOpenChange={setCityModal}
                columnDefs={columnDefs}
                rowData={citiesData}
                dataOnly
                setRowSelection={setCitySelected}
                limit={citiesPagination.limit}
                setLimit={citiesPagination.setLimit}
                currentPage={citiesPagination.currentPage}
                totalData={citiesPagination.totalData}
                totalPages={citiesPagination.totalPages}
                setPage={citiesPagination.setPage}
                addCustomPagination={(data) => {
                  citiesSetCustomPagination({
                    ...citiesCustomPagination,
                    ...data,
                  });
                }}
              />
              <Input
                id="continent_name"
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
                id="continent_code"
                className="w-16"
                disabled
                value={mutatedData.city?.country?.internationalCode}
              />
              <Input
                id="continent_name"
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

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              Marketing
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="marketing_code"
                className="w-16"
                disabled
                value={mutatedData.marketingUser?.code}
              />
              <ModalTable
                title="Marketing"
                loading={false}
                trigger={":"}
                open={marketingModal}
                onOpenChange={setMarketingModal}
                columnDefs={marketingColumn}
                rowData={marketingData}
                dataOnly
                setRowSelection={setMarketingSelected}
                limit={marketingPagination.limit}
                setLimit={marketingPagination.setLimit}
                currentPage={marketingPagination.currentPage}
                totalData={marketingPagination.totalData}
                totalPages={marketingPagination.totalPages}
                setPage={marketingPagination.setPage}
                addCustomPagination={(data) => {
                  marketingSetCustomPagination({
                    ...marketingCustomPagination,
                    ...data,
                  });
                }}
              />
              <Input
                id="marketing_name"
                className="flex-1"
                disabled
                value={mutatedData.marketingUser?.name}
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="int-name" className="text-right">
              Oversea (Luar Negeri)
            </Label>
            <RadioGroup
              value={mutatedData.oversea === true ? "true" : "false"}
              onValueChange={(e) =>
                setMutatedData({ ...mutatedData, oversea: e === "true" })
              }
              className="flex col-span-3"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value={"true"} id="o1" />
                <Label htmlFor="o1">yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value={"false"} id="o2" />
                <Label htmlFor="o2">No</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="int-name" className="text-right">
              Contact Type <span className="text-red-500">*</span>
            </Label>
            <div className="col-span-3 grid grid-cols-5 gap-x-4 gap-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="agent"
                  checked={mutatedData.contactType?.includes("Agent")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "Agent"]
                          : ["Agent"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "Agent"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="agent"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Agent
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="shipper"
                  checked={mutatedData.contactType?.includes("Shipper")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "Shipper"]
                          : ["Shipper"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "Shipper"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="shipper"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Shipper
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="Consignee"
                  checked={mutatedData.contactType?.includes("Consignee")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "Consignee"]
                          : ["Consignee"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "Consignee"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="Consignee"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Consignee
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="EMKL"
                  checked={mutatedData.contactType?.includes("EMKL")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "EMKL"]
                          : ["EMKL"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "EMKL"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="EMKL"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  EMKL
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="IATA"
                  checked={mutatedData.contactType?.includes("IATA")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "IATA"]
                          : ["IATA"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "IATA"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="IATA"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  IATA
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="ssline"
                  checked={mutatedData.contactType?.includes("SSLine")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "SSLine"]
                          : ["SSLine"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "SSLine"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="ssline"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  SSLine
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="depo"
                  checked={mutatedData.contactType?.includes("Depo")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "Depo"]
                          : ["Depo"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "Depo"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="depo"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Depo
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="trucking"
                  checked={mutatedData.contactType?.includes("Trucking")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "Trucking"]
                          : ["Trucking"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "Trucking"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="trucking"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Trucking
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="general"
                  checked={mutatedData.contactType?.includes("General")}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setMutatedData({
                        ...mutatedData,
                        contactType: Array.isArray(mutatedData.contactType)
                          ? [...mutatedData.contactType, "General"]
                          : ["General"],
                      });
                    } else {
                      setMutatedData({
                        ...mutatedData,
                        contactType: mutatedData.contactType.filter(
                          (item) => item !== "General"
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor="general"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  General
                </label>
              </div>
            </div>
          </div>

          <div className="border rounded pb-4">
            <h3 className="py-1 px-4 bg-blue-100">Contact as Agent</h3>

            <div className="px-4 mt-4 space-y-4">
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="city" className="text-right">
                  Group
                </Label>
                <div className="col-span-3 flex gap-2">
                  <Input
                    id="continent_code"
                    className="w-16"
                    disabled
                    value={mutatedData.group?.code}
                  />
                  <ModalTable
                    title="Group"
                    loading={false}
                    trigger={":"}
                    open={groupModal}
                    onOpenChange={setGroupModal}
                    columnDefs={groupColumn}
                    rowData={groupsData}
                    dataOnly
                    setRowSelection={setGroupSelected}
                    limit={groupsPagination.limit}
                    setLimit={groupsPagination.setLimit}
                    currentPage={groupsPagination.currentPage}
                    totalData={groupsPagination.totalData}
                    totalPages={groupsPagination.totalPages}
                    setPage={groupsPagination.setPage}
                    addCustomPagination={(data) => {
                      groupSetCustomPagination({
                        ...groupCustomPagination,
                        ...data,
                      });
                    }}
                  />
                  <Input
                    id="continent_name"
                    className="flex-1"
                    disabled
                    value={mutatedData.group?.groupName}
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="int-name" className="text-right self-start">
                  Principle
                </Label>
                <div className="col-span-3 space-y-4">
                  <Select
                    onValueChange={(value) => {
                      setSelectedPrinciple(
                        principlesData.find((item) => item.id == value)
                      );
                    }}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Job Owner" />
                    </SelectTrigger>
                    <SelectContent>
                      {principlesData.map(
                        (principle: DataPrinciples, index: number) => {
                          return (
                            <SelectItem
                              key={index}
                              value={
                                principle.id ? principle.id.toString() : ""
                              }
                            >
                              {principle.name}
                            </SelectItem>
                          );
                        }
                      )}
                    </SelectContent>
                  </Select>

                  <Table
                    loading={false}
                    rowData={mutatedData.principles}
                    columnDefs={principleColumn}
                    setRowSelection={setSelectedPrinciple}
                    dataOnly
                  />

                  <div className="flex gap-x-2">
                    <Button
                      size={"sm"}
                      onClick={addJob}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Add
                    </Button>
                    <Button
                      onClick={deleteJob}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              Credit Term <span className="text-red-500">*</span>
            </Label>
            <Input
              type="number"
              id="initial-company"
              className="col-span-2"
              value={mutatedData.creditTermDays}
              onChange={(e) =>
                setMutatedData({
                  ...mutatedData,
                  creditTermDays: e.target.value,
                })
              }
            />
            <p>Days</p>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              Credit Term IDR (Max) <span className="text-red-500">*</span>
            </Label>
            <NumericFormat
              value={mutatedData.creditTermIDR}
              customInput={Input}
              className="w-64"
              thousandSeparator
              prefix="Rp "
              onValueChange={(values: any, sourceInfo) =>
                handleCreditTermIdr(values.value)
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              Credit Term USD (Max)
            </Label>
            <NumericFormat
              value={mutatedData.creditTermUSD}
              customInput={Input}
              className="w-64"
              thousandSeparator
              prefix="$ "
              onValueChange={(values: any, sourceInfo) =>
                handleCreditTermUsd(values.value)
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              Latest Shipment Date
            </Label>
            <Input id="initial-company" className="col-span-3" />
          </div>

          <div className="border rounded pb-4">
            <h3 className="py-1 px-4 bg-blue-100">Bank Account</h3>

            <div className="px-4 mt-4 space-y-4">
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="city" className="text-right">
                  Account No
                </Label>
                <Input
                  id="initial-company"
                  className="col-span-3"
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="city" className="text-right">
                  Account Bank Name
                </Label>
                <Input
                  id="initial-company"
                  className="col-span-3"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label htmlFor="city" className="text-right">
                  Account Name
                </Label>
                <Input
                  id="initial-company"
                  className="col-span-3"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                />
              </div>

              <Table
                loading={false}
                rowData={filteredContactBank}
                columnDefs={contactBankColumns}
                setRowSelection={setSelectedContactBank}
                dataOnly
              />

              <div className="flex gap-x-2">
                <Button
                  size={"sm"}
                  className="bg-green-500 hover:bg-green-600"
                  onClick={addContactBank}
                >
                  Add
                </Button>
                <Button
                  size={"sm"}
                  className="bg-green-500 hover:bg-green-600"
                  onClick={deleteContactBank}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function ContactPage() {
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
      valueFormatter: (p) => p.value.toString().padStart(6, "0"),
    },
    { field: "name", headerName: "name" },
    { field: "contactType", headerName: "Contact As" },
    { field: "picName", headerName: "Contact Person" },
    { field: "last", headerName: "Last Ship" },
    { field: "phone", headerName: "Phone" },
    { field: "city.name", headerName: "City" },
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

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Master Contact</h1>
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
