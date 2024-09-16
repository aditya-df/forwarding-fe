/* eslint-disable react/no-unescaped-entities */
"use client";
// import html2pdf from 'html2pdf.js/dist/html2pdf.min.js';
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ColDef } from "ag-grid-community";

import { IoMdPrint } from "react-icons/io";
import { MdWarning } from "react-icons/md";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import TitleContainer from "@/components/layouts/TitledContainer";
import ModalSubHeader from "@/components/widget/modal/subHeader";
import ModalTable from "@/components/widget/modal/modalTable";
import Table from "@/components/layouts/table";
import Modal from "@/components/widget/modal/modal";

import { useStore as useStoreEPL } from "@/stores/transactions/estimate-profit-loss/useStore";
import {
  Data as DataEPL,
  IncomeCostItem,
} from "@/stores/transactions/estimate-profit-loss/model";

import { useStore as useStoreShipmentOrder } from "@/stores/transactions/shipment-order/useStore";
import { Data as DataShipmentOrder } from "@/stores/transactions/shipment-order/model";
import { LoadStatus } from "@/stores/transactions/shipment-order/enum";

import { useStore as useStorePrinciples } from "@/stores/master/principles/useStore";
import { Data as DataPrinciples } from "@/stores/master/principles/model";

import { useStore as useStoreVessel } from "@/stores/master/vessels/useStore";
import { Data as DataVessel } from "@/stores/master/vessels/model";

import { useStore as useStoreContact } from "@/stores/master/contacts/useStore";
import { Data as DataContact } from "@/stores/master/contacts/model";

import { useStore as useStoreAccounts } from "@/stores/master/accounts/useStore";
import { Data as DataAccounts } from "@/stores/master/accounts/model";

import { useStore as useStoreIncomeCostItem } from "@/stores/transactions/income-cost-item/useStore";
import { Data as DataIncomeCost } from "@/stores/transactions/income-cost-item/model";

import useStoreData from "@/hooks/general/useStoreData";
import { toast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { NumericFormat } from "react-number-format";
import {
  formatCurrencyIDR,
  formatCurrencyUSD,
  formatNumber,
  generateUUID,
  removeCommas,
} from "@/lib/utils";
import ModalConfirmation from "@/components/widget/modal/modalConfirmation";

export default function DetailShipmentOrder() {
  const params = useParams();
  const { id } = params;

  const [incomeCostCustomer, setincomeCostCustomer] = useState(false);
  const {
    data: contactsData,
    pagination: contactsPagination,
    customPagination: contactsCustomPagination,
    setCustomPagination: contactsSetCustomPagination,
  } = useStoreData(useStoreContact());
  const contactColumn: ColDef[] = [
    {
      field: "id",
      headerName: "Code",
      cellStyle: { textAlign: "center" },
      valueFormatter: (p) => p.value.toString().padStart(6, "0"),
      maxWidth: 100,
    },
    { field: "name", headerName: "Name" },
    {
      field: "contactAddress",
      headerName: "Address",
      valueFormatter: (p) => {
        return p.value[0].address;
      },
    },
  ];

  const [accountModal, setaccountModal] = useState(false);
  const {
    data: accountsData,
    pagination: accountsPagination,
    customPagination: accountsCustomPagination,
    setCustomPagination: accountsSetCustomPagination,
  } = useStoreData(useStoreAccounts());
  const accountColumn: ColDef[] = [
    {
      field: "code",
      headerName: "Code",
      cellStyle: { textAlign: "center" },
    },
    { field: "accountName", headerName: "Name" },
  ];
  const setAccountSelected = (account: DataAccounts) => {
    if (account && account.id !== undefined) {
      setaccountModal(false);
      setInputIncomeCostItem({
        ...inputIncomeCostItem,
        account,
        accountId: account.id,
      });
    }
  };

  const [inputIncomeCostItem, setInputIncomeCostItem] = useState({
    ...IncomeCostItem.getInstance(),
    customerType: "Shipper",
    transactionType: "INCOME",
    tabName: "Inc Shipper",
  });
  const setType = ({
    customerType,
    transactionType,
    tabName,
  }: {
    customerType: string;
    transactionType: string;
    tabName: string;
  }) => {
    setInputIncomeCostItem({
      ...inputIncomeCostItem,
      customerType,
      transactionType,
      tabName,
    });
  };
  const setCustomerIncomeCostItem = (customer: DataContact) => {
    setInputIncomeCostItem({
      ...inputIncomeCostItem,
      customer,
      customerId: customer.id,
    });
    setincomeCostCustomer(false);
  };

  const incCostColumn: ColDef[] = [
    {
      field: "customer.name",
      headerName: inputIncomeCostItem.customerType,
      cellStyle: { textAlign: "center" },
    },
    { field: "description", headerName: "Description" },
    {
      field: "convertedUSD",
      headerName: "Amount USD",
      valueFormatter: (p) => formatCurrencyUSD(p.value),
    },
    {
      field: "convertedIDR",
      headerName: "Amount IDR",
      valueFormatter: (p) => formatCurrencyIDR(p.value),
    },
    { field: "costToCost", headerName: "Cost to Cost" },
    { field: "costTrucking", headerName: "Cost Trucking" },
  ];

  const [containerInfoModal, setcontainerInfoModal] = useState(false);
  useEffect(() => {
    if (!containerInfoModal) {
      resetInputIncomeCostItem();
    }
  }, [containerInfoModal]);

  const storeEPL = useStoreEPL();
  const { selectedData: selectedEPL, error, errorData } = storeEPL;
  const [mutatedData, setMutatedData] = useState(new DataEPL());

  const principlesStore = useStorePrinciples();

  const {
    data: shipmentOrderData,
    pagination: shipmentOrderPagination,
    customPagination: shipmentOrderCustomPagination,
    setCustomPagination: shipmentOrderSetCustomPagination,
  } = useStoreData(useStoreShipmentOrder());
  const [shipmentOrderModal, setShipmentOrderModal] = useState(false);
  const shipmentOrderColumn: ColDef[] = [
    {
      field: "shipmentOrderNumber",
      headerName: "Shipment Order",
      cellStyle: { textAlign: "center" },
    },
    { field: "bookingConfirmation.principle.name", headerName: "Principle" },
    {
      field:
        "bookingConfirmation.bookingConfirmationDetail.estimateTimeDelivery",
      headerName: "ETD / ETA",
    },
    { field: "bookingConfirmation.shipper.name", headerName: "Shipper" },
    {
      field: "bookingConfirmation.bookingConfirmationDetail.agent.name",
      headerName: "Agent",
    },
  ];

  function groupByCustomMapping(
    data: any[],
    groupNameMapping: { [key: string]: string }
  ): { groupName: string; items: any[] }[] {
    const groupedData: { [key: string]: { groupName: string; items: any[] } } =
      {};

    // Initialize all groups from customGroupNameMapping
    Object.values(groupNameMapping).forEach((groupName) => {
      groupedData[groupName] = {
        groupName: groupName,
        items: [],
      };
    });

    data.forEach((item: any) => {
      const key = `${item.customerType}-${item.transactionType}`;
      const groupName = groupNameMapping[key] || key; // Use custom name if available, else fallback to default

      // Initialize the group if it doesn't exist
      if (!groupedData[groupName]) {
        groupedData[groupName] = {
          groupName: groupName,
          items: [],
        };
      }

      // Add the item to the relevant group
      groupedData[groupName].items.push(item);
    });

    return Object.values(groupedData);
  }

  const customGroupNameMapping: { [key: string]: string } = {
    "Shipper-INCOME": "Inc Shipper",
    "Agent-INCOME": "Inc Agent",
    "SSLine-COST": "Cost SSLine",
    "EMKL-COST": "Cost EMKL",
    "Shipper-COST": "Cost Discount",
    "Agent-COST": "Cost Agent",
    "Depo-COST": "Cost Depo",
  };

  const getIncomeCostItem = async (id: string) => {
    const res = await incomeCostStore.getDetail(id);
    return groupByCustomMapping(res, customGroupNameMapping);
  };

  const selectShipmentOrder = async (data: DataShipmentOrder) => {
    const items = await getIncomeCostItem(
      (id != "new" ? id.toString() : "") ||
        data.bookingConfirmation?.bookingConfirmationProfitloss?.id?.toString() ||
        ""
    );

    const count = countGroup(items);
    setMutatedData({
      ...mutatedData,
      id: data.bookingConfirmation?.bookingConfirmationProfitloss.id?.toString(),
      shipmentOrder: data,
      items,
      ...count,
    });
    setShipmentOrderModal(false);
  };

  const countGroup = (items: { groupName: string; items: any[] }[]) => {
    const estimateIncShipperIDR =
      items
        .find((x) => x.groupName === "Inc Shipper")
        ?.items.reduce((a, b) => a + parseInt(b.convertedIDR), 0) || 0;
    const estimateIncShipperUSD =
      items
        .find((x) => x.groupName === "Inc Shipper")
        ?.items.reduce((a, b) => a + parseInt(b.convertedUSD), 0) || 0;
    const estimateIncAgentIDR =
      items
        .find((x) => x.groupName === "Inc Agent")
        ?.items.reduce((a, b) => a + parseInt(b.convertedIDR), 0) || 0;
    const estimateIncAgentUSD =
      items
        .find((x) => x.groupName === "Inc Agent")
        ?.items.reduce((a, b) => a + parseInt(b.convertedUSD), 0) || 0;
    const estimateCostSSLineIDR =
      items
        .find((x) => x.groupName === "Cost SSLine")
        ?.items.reduce((a, b) => a + parseInt(b.convertedIDR), 0) || 0;
    const estimateCostSSLineUSD =
      items
        .find((x) => x.groupName === "Cost SSLine")
        ?.items.reduce((a, b) => a + parseInt(b.convertedUSD), 0) || 0;
    const estimateCostEMKLIDR =
      items
        .find((x) => x.groupName === "Cost EMKL")
        ?.items.reduce((a, b) => a + parseInt(b.convertedIDR), 0) || 0;
    const estimateCostEMKLUSD =
      items
        .find((x) => x.groupName === "Cost EMKL")
        ?.items.reduce((a, b) => a + parseInt(b.convertedUSD), 0) || 0;
    const estimateCostShipperIDR =
      items
        .find((x) => x.groupName === "Cost Discount")
        ?.items.reduce((a, b) => a + parseInt(b.convertedIDR), 0) || 0;
    const estimateCostShipperUSD =
      items
        .find((x) => x.groupName === "Cost Discount")
        ?.items.reduce((a, b) => a + parseInt(b.convertedUSD), 0) || 0;
    const estimateCostAgentIDR =
      items
        .find((x) => x.groupName === "Cost Agent")
        ?.items.reduce((a, b) => a + parseInt(b.convertedIDR), 0) || 0;
    const estimateCostAgentUSD =
      items
        .find((x) => x.groupName === "Cost Agent")
        ?.items.reduce((a, b) => a + parseInt(b.convertedUSD), 0) || 0;
    const estimateCostDepoIDR =
      items
        .find((x) => x.groupName === "Cost Depo")
        ?.items.reduce((a, b) => a + parseInt(b.convertedIDR), 0) || 0;
    const estimateCostDepoUSD =
      items
        .find((x) => x.groupName === "Cost Depo")
        ?.items.reduce((a, b) => a + parseInt(b.convertedUSD), 0) || 0;

    const totalIncomeCTCIDR = items
      .filter((x) => {
        return x.groupName === "Inc Shipper" || x.groupName === "Inc Agent";
      })
      .flatMap((x) => x.items)
      .reduce((a, b) => {
        return b.costToCost ? a + parseInt(b.convertedIDR) : a;
      }, 0);

    const totalIncomeCTCUSD = items
      .filter((x) => {
        return x.groupName === "Inc Shipper" || x.groupName === "Inc Agent";
      })
      .flatMap((x) => x.items)
      .reduce((a, b) => {
        return b.costToCost ? a + parseInt(b.convertedUSD) : a;
      }, 0);

    const totalCostCTCIDR = items
      .filter((x) => {
        return (
          x.groupName === "Cost SSLine" ||
          x.groupName === "Cost EMKL" ||
          x.groupName === "Cost Agent" ||
          x.groupName === "Cost Depo" ||
          x.groupName === "Cost Discount"
        );
      })
      .flatMap((x) => x.items)
      .reduce((a, b) => {
        return b.costToCost ? a + parseInt(b.convertedIDR) : a;
      }, 0);
    const totalCostCTCUSD = items
      .filter((x) => {
        return (
          x.groupName === "Cost SSLine" ||
          x.groupName === "Cost EMKL" ||
          x.groupName === "Cost Agent" ||
          x.groupName === "Cost Depo" ||
          x.groupName === "Cost Discount"
        );
      })
      .flatMap((x) => x.items)
      .reduce((a, b) => {
        return b.costToCost ? a + parseInt(b.convertedUSD) : a;
      }, 0);

    const totalIDR =
      estimateIncShipperIDR +
      estimateIncAgentIDR -
      estimateCostSSLineIDR -
      estimateCostEMKLIDR -
      estimateCostShipperIDR -
      estimateCostAgentIDR -
      estimateCostDepoIDR;

    const totalUSD =
      estimateIncShipperUSD +
      estimateIncAgentUSD -
      estimateCostSSLineUSD -
      estimateCostEMKLUSD -
      estimateCostShipperUSD -
      estimateCostAgentUSD -
      estimateCostDepoUSD;

    const grandTotal = totalIDR + totalUSD;

    return {
      estimateIncShipperIDR,
      estimateIncShipperUSD,
      estimateIncAgentIDR,
      estimateIncAgentUSD,
      estimateCostSSLineIDR,
      estimateCostSSLineUSD,
      estimateCostEMKLIDR,
      estimateCostEMKLUSD,
      estimateCostShipperIDR,
      estimateCostShipperUSD,
      estimateCostAgentIDR,
      estimateCostAgentUSD,
      estimateCostDepoIDR,
      estimateCostDepoUSD,

      estimateShipperIDR: estimateIncShipperIDR - estimateCostShipperIDR,
      estimateShipperUSD: estimateIncShipperUSD - estimateCostShipperUSD,
      estimateAgentIDR: estimateIncAgentIDR - estimateCostAgentIDR,
      estimateAgentUSD: estimateIncAgentUSD - estimateCostAgentUSD,

      totalCostIDR:
        estimateCostSSLineIDR +
        estimateCostEMKLIDR +
        estimateCostShipperIDR +
        estimateCostAgentIDR +
        estimateCostDepoIDR,
      totalCostUSD:
        estimateCostSSLineUSD +
        estimateCostEMKLUSD +
        estimateCostShipperUSD +
        estimateCostAgentUSD +
        estimateCostDepoUSD,
      totalIncomeIDR: estimateIncShipperIDR + estimateIncAgentIDR,
      totalIncomeUSD: estimateIncShipperUSD + estimateIncAgentUSD,

      totalIDR,
      totalUSD,
      grandTotal,

      totalIncomeCTCIDR,
      totalIncomeCTCUSD,
      totalCostCTCIDR,
      totalCostCTCUSD,
    };
  };

  const [invalidBLModal, setinvalidBLModal] = useState(false);

  const router = useRouter();
  const close = () => {
    router.push(`/transactions/estimate-profit-loss`);
  };

  const handleSaveModal = async () => {
    let title;
    if (typeof id === "string" && id != "new") {
      await storeEPL.update({
        ...mutatedData,
        id,
        marginRatioProfit:
          mutatedData?.marginRatioProfit ?? (profit / margin) * 100,
        marginRatioCost: mutatedData?.marginRatioCost ?? (profit / cost) * 100,
      });
      title = "Updated Successfully";
    } else {
      await storeEPL.create({
        ...mutatedData,
        marginRatioProfit:
          mutatedData?.marginRatioProfit ?? (profit / margin) * 100,
        marginRatioCost: mutatedData?.marginRatioCost ?? (profit / cost) * 100,
      });
      title = "Created Successfully";
    }

    if (!error) {
      toast({
        title,
        description: "Your shipment order has been updated.",
      });
      close();
    }
  };

  useEffect(() => {
    principlesStore.getList({ page: 1, limit: 100 });
    if (typeof id === "string" && id != "new") {
      storeEPL.getDetail(id);
    }
  }, [id]);
  useEffect(() => {
    if (selectedEPL && selectedEPL.shipmentOrder) {
      setMutatedData({
        ...selectedEPL,
        sellingRate: parseInt(selectedEPL.sellingRate?.toString() || "0"),
        buyingRate: parseInt(selectedEPL.buyingRate?.toString() || "0"),
      });
      selectShipmentOrder(selectedEPL.shipmentOrder);
    }
  }, [selectedEPL]);
  useEffect(() => {
    if (error) {
      const errorMessage = errorData.result.map((error: any) => {
        return error.messages.map((message: string) => {
          return message;
        });
      });

      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: (
          <ul className="list-disc list-inside">
            {errorMessage.flat().map((message: string, index: number) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        ),
      });
    }
  }, [error]);

  useEffect(() => {
    if (inputIncomeCostItem.quantity && inputIncomeCostItem.perUnitCost) {
      setInputIncomeCostItem({
        ...inputIncomeCostItem,
        totalAmount:
          inputIncomeCostItem.quantity * inputIncomeCostItem.perUnitCost,
      });
    } else {
      setInputIncomeCostItem({ ...inputIncomeCostItem, totalAmount: 0 });
    }
  }, [inputIncomeCostItem.quantity, inputIncomeCostItem.perUnitCost]);

  const incomeCostStore = useStoreIncomeCostItem();
  const { error: errorIncomeCost } = incomeCostStore;
  const resetInputIncomeCostItem = () => {
    setInputIncomeCostItem({
      ...IncomeCostItem.getInstance(),
      customerType: inputIncomeCostItem.customerType,
      transactionType: inputIncomeCostItem.transactionType,
      tabName: inputIncomeCostItem.tabName,
    });
  };
  const saveIncomeCostItem = async () => {
    const obj = {
      ...inputIncomeCostItem,
      id: inputIncomeCostItem?.id ?? generateUUID(),
      eplId:
        mutatedData.shipmentOrder?.bookingConfirmation
          ?.bookingConfirmationProfitloss.id,
      totalAmount: parseInt(inputIncomeCostItem.totalAmount?.toString() || "0"),
      quantity: parseInt(inputIncomeCostItem.quantity?.toString() || "0"),
      perUnitCost: parseInt(inputIncomeCostItem.perUnitCost?.toString() || "0"),
    };

    if (obj.kursType === "USD") {
      obj.convertedUSD = obj.totalAmount;
      obj.convertedIDR = 0;
    } else {
      obj.convertedUSD = 0;
      obj.convertedIDR = obj.totalAmount;
    }

    const items = mutatedData.items.map((item: any) => {
      if (item.groupName === inputIncomeCostItem.tabName) {
        return {
          ...item,
          items: item.items.some(
            (existingItem: any) => existingItem.id === obj.id
          )
            ? item.items.map((existing: any) =>
                existing.id === obj.id ? { ...existing, ...obj } : existing
              )
            : [...item.items, obj],
        };
      }
      return item;
    });
    const count = countGroup(items);
    setMutatedData({
      ...mutatedData,
      items,
      ...count,
    });
    resetInputIncomeCostItem();
    setcontainerInfoModal(false);
  };

  const getRowDataItem = (groupName: string) => {
    const res = mutatedData?.items?.find(
      (item: any) => item.groupName === groupName
    );
    return res ? res.items : [];
  };

  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };
  const handleDelete = async () => {
    if (inputIncomeCostItem?.id && mutatedData.shipmentOrder) {
      const items = mutatedData.items.map((item: any) => {
        if (item.groupName === inputIncomeCostItem.tabName) {
          const items = item.items.filter(
            (existingItem: any) => existingItem.id !== inputIncomeCostItem.id
          );
          return {
            ...item,
            items,
          };
        }
        return item;
      });
      const count = countGroup(items);
      setMutatedData({
        ...mutatedData,
        items,
        ...count,
      });
      resetInputIncomeCostItem();
      closeModal();
    }
  };

  const margin = useMemo(() => {
    return (
      mutatedData.totalIncomeIDR / mutatedData.kursRate +
        mutatedData.totalIncomeUSD || 0
    );
  }, [
    mutatedData.totalIncomeIDR,
    mutatedData.kursRate,
    mutatedData.totalIncomeUSD,
  ]);
  const cost = useMemo(() => {
    return (
      mutatedData.totalCostIDR / mutatedData.kursRate +
        mutatedData.totalCostUSD || 0
    );
  }, [
    mutatedData.totalCostIDR,
    mutatedData.kursRate,
    mutatedData.totalCostUSD,
  ]);
  const profit = useMemo(() => {
    return margin - cost;
  }, [margin, cost]);

  return (
    <div className="p-4">
      <TitleContainer
        title={`EPL - ${
          mutatedData?.shipmentOrder?.bookingConfirmation?.job?.jobName ?? ""
        }`}
      >
        <div className="flex gap-x-2 pb-1 border-b w-full justify-between">
          <div>
            <ModalSubHeader
              save={handleSaveModal}
              close={close}
              customButton={
                <>
                  <Button
                    onClick={() => setinvalidBLModal(true)}
                    variant={"ghost"}
                    size={"sm"}
                    className="hover:bg-gray-200"
                  >
                    <IoMdPrint className="mr-2 h-4 w-4" />
                    Print EPL
                  </Button>
                </>
              }
            />
          </div>

          <div className="flex gap-x-4 text-sm">
            <div className="flex gap-x-2 items-center">
              <Label htmlFor="shipmentOrderNumber">Job Number</Label>
              <Input className="w-20" />
            </div>
            <div className="flex gap-x-2 items-center">
              <Label htmlFor="shipmentOrderNumber">Sub Job No</Label>
              <Input className="w-20" />
            </div>
          </div>
        </div>

        <div className="grid gap-y-2 w-10/12">
          <div className="grid grid-cols-3 gap-4">
            <div className="grid gap-4">
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="shipmentOrderNumber">
                  Shipment Order Number
                </Label>
                <div className="flex items-center gap-x-2 col-span-3">
                  <Input
                    disabled
                    value={mutatedData?.shipmentOrder?.shipmentOrderNumber}
                  />
                  <ModalTable
                    title="List Shipment Order"
                    trigger={":"}
                    contentClassName="min-w-[50vw]"
                    open={shipmentOrderModal}
                    columnDefs={shipmentOrderColumn}
                    loading={false}
                    dataOnly
                    onOpenChange={setShipmentOrderModal}
                    rowData={shipmentOrderData}
                    setRowSelection={selectShipmentOrder}
                    limit={shipmentOrderPagination.limit}
                    setLimit={shipmentOrderPagination.setLimit}
                    currentPage={shipmentOrderPagination.currentPage}
                    totalData={shipmentOrderPagination.totalData}
                    totalPages={shipmentOrderPagination.totalPages}
                    setPage={shipmentOrderPagination.setPage}
                    addCustomPagination={(data) => {
                      shipmentOrderSetCustomPagination({
                        ...shipmentOrderCustomPagination,
                        ...data,
                      });
                    }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="shipmentOrderNumber">ETD/ETA</Label>
                <Input
                  id="shipmentOrderNumber"
                  disabled
                  className="col-span-3"
                  value={
                    mutatedData?.shipmentOrder?.bookingConfirmation
                      ?.bookingConfirmationDetail?.estimateTimeArrival ||
                    mutatedData?.shipmentOrder?.bookingConfirmation
                      ?.bookingConfirmationDetail?.estimateTimeDelivery
                  }
                />
              </div>
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="shipmentOrderNumber">Principle By</Label>
                <Input
                  id="shipmentOrderNumber"
                  disabled
                  className="col-span-3"
                  value={
                    mutatedData?.shipmentOrder?.bookingConfirmation?.principle
                      ?.name
                  }
                />
              </div>
            </div>
            <div className="grid gap-4">
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="shipmentOrderNumber">Shipper</Label>
                <Input
                  id="shipmentOrderNumber"
                  disabled
                  className="col-span-3"
                  value={
                    mutatedData?.shipmentOrder?.bookingConfirmation?.shipper
                      ?.name
                  }
                />
              </div>
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="shipmentOrderNumber">Agent</Label>
                <Input
                  id="shipmentOrderNumber"
                  disabled
                  className="col-span-3"
                  value={
                    mutatedData?.shipmentOrder?.bookingConfirmation
                      ?.bookingConfirmationDetail?.agent?.name
                  }
                />
              </div>
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="shipmentOrderNumber">Close EPL</Label>
                <div className="col-span-3 grid grid-cols-4 gap-x-2">
                  <Input id="shipmentOrderNumber" disabled />
                  <Label htmlFor="shipmentOrderNumber">Shipment Status</Label>
                  <Input
                    id="shipmentOrderNumber"
                    disabled
                    className="col-span-2"
                    value={mutatedData?.shipmentOrder?.shipmentStatus}
                  />
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="shipmentOrderNumber">Date Exchange Rate</Label>
                <Input
                  id="shipmentOrderNumber"
                  disabled
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="exchangeRate">Exchange Rate</Label>
                <NumericFormat
                  id="exchangeRate"
                  value={
                    mutatedData?.shipmentOrder?.bookingConfirmation
                      ?.bookingConfirmationProfitloss?.kursRate
                  }
                  customInput={Input}
                  thousandSeparator
                  disabled
                  prefix={"Rp "}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 gap-x-2">
                <Label htmlFor="shipmentOrderNumber">Job Entry Date</Label>
                <Input
                  id="shipmentOrderNumber"
                  disabled
                  className="col-span-3"
                  value={mutatedData?.shipmentOrder?.dateShipper}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="border rounded">
              <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                Selling - Buying Rate (USD)
              </h1>
              <div className="p-2 space-y-2">
                <div className="grid grid-cols-4 gap-x-2">
                  <Label
                    htmlFor="initial-company"
                    className="text-right whitespace-nowrap"
                  >
                    Buying Rate<span className="text-red-500">*</span>
                  </Label>
                  <NumericFormat
                    value={mutatedData.buyingRate}
                    customInput={Input}
                    className="w-64"
                    thousandSeparator
                    onValueChange={(values: any, sourceInfo) => {
                      let kursRate = mutatedData.kursRate;
                      if (mutatedData.sellingRate) {
                        kursRate = (values.value + mutatedData.sellingRate) / 2;
                      }

                      setMutatedData({
                        ...mutatedData,
                        buyingRate: values.value,
                        kursRate,
                      });
                    }}
                  />
                </div>
                <div className="grid grid-cols-4 gap-x-2">
                  <Label
                    htmlFor="initial-company"
                    className="text-right whitespace-nowrap"
                  >
                    Selling Rate<span className="text-red-500">*</span>
                  </Label>
                  <NumericFormat
                    value={mutatedData.sellingRate}
                    customInput={Input}
                    className="w-64"
                    thousandSeparator
                    onValueChange={(values: any, sourceInfo) => {
                      let kursRate = mutatedData.kursRate;
                      if (mutatedData.buyingRate) {
                        kursRate = (values.value + mutatedData.buyingRate) / 2;
                      }

                      setMutatedData({
                        ...mutatedData,
                        sellingRate: values.value,
                        kursRate,
                      });
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="border rounded">
              <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                Ratio Profit / Income
              </h1>
              <div className="p-2 overflow-y-auto space-y-2">
                <NumericFormat
                  customInput={Input}
                  value={(profit / margin) * 100 || 0}
                  decimalScale={2}
                  disabled
                />
              </div>
            </div>
            <div className="border rounded">
              <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                Ratio Profit / Cost
              </h1>
              <div className="p-2 overflow-y-auto space-y-2">
                <NumericFormat
                  customInput={Input}
                  value={(profit / cost) * 100 || 0}
                  decimalScale={2}
                  disabled
                />
              </div>
            </div>
          </div>

          <Tabs defaultValue="incShipper" className="border">
            <TabsList>
              <TabsTrigger
                value="incShipper"
                onClick={() =>
                  setType({
                    customerType: "Shipper",
                    transactionType: "INCOME",
                    tabName: "Inc Shipper",
                  })
                }
              >
                Inc Shipper
              </TabsTrigger>
              <TabsTrigger
                value="incAgent"
                onClick={() =>
                  setType({
                    customerType: "Agent",
                    transactionType: "INCOME",
                    tabName: "Inc Agent",
                  })
                }
              >
                Inc Agent
              </TabsTrigger>
              <TabsTrigger
                value="costSSline"
                onClick={() =>
                  setType({
                    customerType: "SSLine",
                    transactionType: "COST",
                    tabName: "Cost SSLine",
                  })
                }
              >
                Cost SSLine
              </TabsTrigger>
              <TabsTrigger
                value="costEMKL"
                onClick={() =>
                  setType({
                    customerType: "EMKL",
                    transactionType: "COST",
                    tabName: "Cost EMKL",
                  })
                }
              >
                Cost EMKL
              </TabsTrigger>
              <TabsTrigger
                value="costDiscount"
                onClick={() =>
                  setType({
                    customerType: "Shipper",
                    transactionType: "COST",
                    tabName: "Cost Discount",
                  })
                }
              >
                Cost Discount
              </TabsTrigger>
              <TabsTrigger
                value="costAgent"
                onClick={() =>
                  setType({
                    customerType: "Agent",
                    transactionType: "COST",
                    tabName: "Cost Agent",
                  })
                }
              >
                Cost Agent
              </TabsTrigger>
              <TabsTrigger
                value="costDepo"
                onClick={() =>
                  setType({
                    customerType: "Depo",
                    transactionType: "COST",
                    tabName: "Cost Depo",
                  })
                }
              >
                Cost Depo
              </TabsTrigger>
            </TabsList>
            <TabsContent value="incShipper">
              <div className="p-4 space-y-4">
                <Table
                  columnDefs={incCostColumn}
                  loading={false}
                  dataOnly
                  rowData={getRowDataItem("Inc Shipper")}
                  setRowSelection={(value) => {
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      ...value,
                      tabName: "Inc Shipper",
                    });
                  }}
                />

                <div className="flex justify-between">
                  <div className="flex gap-x-2">
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Add
                    </Button>
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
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
                    <Button
                      size={"sm"}
                      className="bg-amber-300 hover:bg-amber-400 text-rose-600"
                    >
                      Ignore
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="incAgent">
              <div className="p-4 space-y-4">
                <Table
                  columnDefs={incCostColumn}
                  loading={false}
                  dataOnly
                  rowData={getRowDataItem("Inc Agent")}
                  setRowSelection={(value) =>
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      ...value,
                      tabName: "Inc Agent",
                    })
                  }
                />

                <div className="flex justify-between">
                  <div className="flex gap-x-2">
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Add
                    </Button>
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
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
                    <Button
                      size={"sm"}
                      className="bg-amber-300 hover:bg-amber-400 text-rose-600"
                    >
                      Ignore
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="costSSline">
              <div className="p-4 space-y-4">
                <Table
                  columnDefs={incCostColumn}
                  loading={false}
                  dataOnly
                  rowData={getRowDataItem("Cost SSLine")}
                  setRowSelection={(value) =>
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      ...value,
                      tabName: "Cost SSLine",
                    })
                  }
                />

                <div className="flex justify-between">
                  <div className="flex gap-x-2">
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Add
                    </Button>
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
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
                    <Button
                      size={"sm"}
                      className="bg-amber-300 hover:bg-amber-400 text-rose-600"
                    >
                      Ignore
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="costEMKL">
              <div className="p-4 space-y-4">
                <Table
                  columnDefs={incCostColumn}
                  loading={false}
                  dataOnly
                  rowData={getRowDataItem("Cost EMKL")}
                  setRowSelection={(value) => {
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      ...value,
                      tabName: "Cost EMKL",
                    });
                  }}
                />

                <div className="flex justify-between">
                  <div className="flex gap-x-2">
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Add
                    </Button>
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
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
                    <Button
                      size={"sm"}
                      className="bg-amber-300 hover:bg-amber-400 text-rose-600"
                    >
                      Ignore
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="costDiscount">
              <div className="p-4 space-y-4">
                <Table
                  columnDefs={incCostColumn}
                  loading={false}
                  dataOnly
                  rowData={getRowDataItem("Cost Discount")}
                  setRowSelection={(value) =>
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      ...value,
                      tabName: "Cost Discount",
                    })
                  }
                />

                <div className="flex justify-between">
                  <div className="flex gap-x-2">
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Add
                    </Button>
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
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
                    <Button
                      size={"sm"}
                      className="bg-amber-300 hover:bg-amber-400 text-rose-600"
                    >
                      Ignore
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="costAgent">
              <div className="p-4 space-y-4">
                <Table
                  columnDefs={incCostColumn}
                  loading={false}
                  dataOnly
                  rowData={getRowDataItem("Cost Agent")}
                  setRowSelection={(value) =>
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      ...value,
                      tabName: "Cost Agent",
                    })
                  }
                />

                <div className="flex justify-between">
                  <div className="flex gap-x-2">
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Add
                    </Button>
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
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
                    <Button
                      size={"sm"}
                      className="bg-amber-300 hover:bg-amber-400 text-rose-600"
                    >
                      Ignore
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="costDepo">
              <div className="p-4 space-y-4">
                <Table
                  columnDefs={incCostColumn}
                  loading={false}
                  dataOnly
                  rowData={getRowDataItem("Cost Depo")}
                  setRowSelection={(value) =>
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      ...value,
                      tabName: "Cost Depo",
                    })
                  }
                />

                <div className="flex justify-between">
                  <div className="flex gap-x-2">
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Add
                    </Button>
                    <Button
                      onClick={() => setcontainerInfoModal(true)}
                      size={"sm"}
                      className="bg-green-500 hover:bg-green-600"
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
                    <Button
                      size={"sm"}
                      className="bg-amber-300 hover:bg-amber-400 text-rose-600"
                    >
                      Ignore
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          <div className="grid grid-cols-3 gap-x-4">
            <TitleContainer title="Total Income CTC">
              <div className="flex gap-x-4">
                <div className="flex gap-x-2 items-center">
                  <Label>USD</Label>
                  <NumericFormat
                    value={mutatedData.totalIncomeCTCUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                  />
                </div>
                <div className="flex gap-x-2 items-center">
                  <Label>IDR</Label>
                  <NumericFormat
                    value={mutatedData.totalIncomeCTCIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                  />
                </div>
              </div>
            </TitleContainer>
            <TitleContainer title="Total Cost CTC">
              <div className="flex gap-x-4">
                <div className="flex gap-x-2 items-center">
                  <Label>USD</Label>
                  <NumericFormat
                    value={mutatedData.totalCostCTCUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                  />
                </div>
                <div className="flex gap-x-2 items-center">
                  <Label>IDR</Label>
                  <NumericFormat
                    value={mutatedData.totalCostCTCIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                  />
                </div>
              </div>
            </TitleContainer>
          </div>

          <TitleContainer title="Total Estimated">
            <table className="w-full gap-2 border-spacing-2">
              <tr>
                <td className="p-1 text-center"></td>
                <td className="p-1 text-center">Inc Shipper</td>
                <td className="p-1 text-center">Inc Agent</td>
                <td className="p-1 text-center">Cost SSLine</td>
                <td className="p-1 text-center">Cost EMKL</td>
                <td className="p-1 text-center">Cost Discount</td>
                <td className="p-1 text-center">Cost Agent</td>
                <td className="p-1 text-center">Cost Depo</td>
                <td className="p-1 text-center">Total</td>
              </tr>

              <tr>
                <td className="p-1">USD</td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateIncShipperUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateIncAgentUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostSSLineUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostEMKLUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostShipperUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostAgentUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostDepoUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.totalUSD}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"$ "}
                    className="col-span-3"
                  />
                </td>
              </tr>
              <tr>
                <td className="p-1">IDR</td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateIncShipperIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateIncAgentIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostSSLineIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostEMKLIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostShipperIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostAgentIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.estimateCostDepoIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
                <td className="p-1">
                  <NumericFormat
                    value={mutatedData?.totalIDR}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
              </tr>
              <tr>
                <td colSpan={7}></td>
                <td className="text-right pr-2">Grand Total</td>
                <td>
                  <NumericFormat
                    value={mutatedData?.grandTotal}
                    customInput={Input}
                    thousandSeparator
                    disabled
                    prefix={"Rp "}
                    className="col-span-3"
                  />
                </td>
              </tr>
            </table>
          </TitleContainer>
        </div>
      </TitleContainer>

      <Modal
        title={inputIncomeCostItem.tabName}
        open={containerInfoModal}
        close={() => setcontainerInfoModal(false)}
        contentClassName="min-w-[800px]"
        save={() => {
          saveIncomeCostItem();
        }}
      >
        <table>
          <tr>
            <td className="border p-2">Invoice To</td>
            <td className="border p-2" colSpan={3}>
              <p>{inputIncomeCostItem.customerType}</p>
            </td>
          </tr>
          <tr>
            <td className="border p-2">{inputIncomeCostItem.customerType}</td>
            <td className="border p-2" colSpan={3}>
              <div className="flex gap-x-2">
                <Input
                  disabled
                  className="w-20"
                  value={inputIncomeCostItem?.customer?.id}
                />
                <ModalTable
                  title={`List ${inputIncomeCostItem.customerType}`}
                  trigger={":"}
                  open={incomeCostCustomer}
                  columnDefs={contactColumn}
                  loading={false}
                  dataOnly
                  onOpenChange={(open) => {
                    contactsPagination.getList({
                      limit: contactsPagination.limit,
                      page: contactsPagination.page,
                      searchByContactType: inputIncomeCostItem.customerType,
                    });
                    setincomeCostCustomer(open);
                  }}
                  rowData={contactsData}
                  setRowSelection={setCustomerIncomeCostItem}
                  limit={contactsPagination.limit}
                  setLimit={contactsPagination.setLimit}
                  currentPage={contactsPagination.currentPage}
                  totalData={contactsPagination.totalData}
                  totalPages={contactsPagination.totalPages}
                  setPage={contactsPagination.setPage}
                  addCustomPagination={(data) => {
                    contactsSetCustomPagination({
                      ...contactsCustomPagination,
                      ...data,
                    });
                  }}
                />
                <Input disabled value={inputIncomeCostItem?.customer?.name} />
              </div>
            </td>
          </tr>
          <tr>
            <td className="border p-2">Account</td>
            <td className="border p-2" colSpan={3}>
              <div className="flex gap-x-2 justify-around">
                <div className="flex gap-x-2">
                  <Input
                    disabled
                    className="w-20"
                    value={inputIncomeCostItem?.account?.id}
                  />
                  <ModalTable
                    title="List Account"
                    loading={false}
                    trigger={":"}
                    open={accountModal}
                    onOpenChange={setaccountModal}
                    columnDefs={accountColumn}
                    rowData={accountsData}
                    dataOnly
                    setRowSelection={setAccountSelected}
                    limit={accountsPagination.limit}
                    setLimit={accountsPagination.setLimit}
                    currentPage={accountsPagination.currentPage}
                    totalData={accountsPagination.totalData}
                    totalPages={accountsPagination.totalPages}
                    setPage={accountsPagination.setPage}
                    addCustomPagination={(data) => {
                      accountsSetCustomPagination({
                        ...accountsCustomPagination,
                        ...data,
                      });
                    }}
                  />
                </div>
                <RadioGroup
                  className="flex gap-y-3"
                  value={inputIncomeCostItem?.containerSize?.toString()}
                  onValueChange={(e) =>
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      containerSize: e == "M3" ? "M3" : parseInt(e),
                    })
                  }
                >
                  <div className="flex items-center space-x-0.5">
                    <RadioGroupItem value={"20"} id="20" />
                    <Label htmlFor="20">20</Label>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <RadioGroupItem value={"40"} id="40" />
                    <Label htmlFor="40">40</Label>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <RadioGroupItem value={"45"} id="45" />
                    <Label htmlFor="45">45</Label>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <RadioGroupItem value={"M3"} id="M3" />
                    <Label htmlFor="M3">M3</Label>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <RadioGroupItem value={"All"} id="All" />
                    <Label htmlFor="All">All</Label>
                  </div>
                </RadioGroup>

                <div className="flex items-center space-x-0.5">
                  <Checkbox id="freehand" disabled />
                  <label
                    htmlFor="freehand"
                    className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Split Account
                  </label>
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td className="border p-2">Account Name</td>
            <td className="border p-2" colSpan={3}>
              <Input
                disabled
                value={inputIncomeCostItem?.account?.accountName}
              />
            </td>
          </tr>
          <tr>
            <td className="border p-2">Description</td>
            <td className="border p-2" colSpan={3}>
              <Textarea
                id="remarks"
                value={inputIncomeCostItem?.description}
                onChange={(e) => {
                  setInputIncomeCostItem({
                    ...inputIncomeCostItem,
                    description: e.target.value,
                  });
                }}
              />
            </td>
          </tr>
          <tr>
            <td className="border p-2"></td>
            <td className="border p-2" colSpan={3}>
              <div className="flex justify-around">
                <RadioGroup
                  className="flex gap-y-3"
                  value={inputIncomeCostItem?.kursType}
                  onValueChange={(e) =>
                    setInputIncomeCostItem({
                      ...inputIncomeCostItem,
                      kursType: e,
                    })
                  }
                >
                  <div className="flex items-center space-x-0.5">
                    <RadioGroupItem value={"USD"} id="USD" />
                    <Label htmlFor="USD">USD</Label>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <RadioGroupItem value={"IDR"} id="IDR" />
                    <Label htmlFor="IDR">IDR</Label>
                  </div>
                </RadioGroup>

                <div className="flex items-center space-x-0.5">
                  <Checkbox
                    checked={inputIncomeCostItem.costTrucking}
                    onCheckedChange={(checked: boolean) => {
                      setInputIncomeCostItem({
                        ...inputIncomeCostItem,
                        costTrucking: checked,
                      });
                    }}
                  />
                  <label
                    htmlFor="freehand"
                    className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Additional
                  </label>
                </div>
                <div className="flex items-center space-x-0.5">
                  <Checkbox id="freehand" />
                  <label
                    htmlFor="freehand"
                    className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Cost Trucking
                  </label>
                </div>
                <div className="flex items-center space-x-0.5">
                  <Checkbox
                    checked={inputIncomeCostItem.costToCost}
                    onCheckedChange={(checked: boolean) => {
                      setInputIncomeCostItem({
                        ...inputIncomeCostItem,
                        costToCost: checked,
                      });
                    }}
                  />
                  <label
                    htmlFor="freehand"
                    className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Cost to Cost
                  </label>
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td className="border p-2">Quantity Unit</td>
            <td className="border p-2" colSpan={3}>
              <NumericFormat
                value={inputIncomeCostItem?.quantity}
                customInput={Input}
                className="w-64"
                thousandSeparator
                onValueChange={(values: any, sourceInfo) => {
                  setInputIncomeCostItem({
                    ...inputIncomeCostItem,
                    quantity: values.value,
                  });
                }}
              />
            </td>
          </tr>
          <tr>
            <td className="border p-2">Per Unit Cost</td>
            <td className="border p-2">
              <NumericFormat
                value={inputIncomeCostItem?.perUnitCost}
                customInput={Input}
                className="w-64"
                thousandSeparator
                onValueChange={(values: any, sourceInfo) => {
                  setInputIncomeCostItem({
                    ...inputIncomeCostItem,
                    perUnitCost: values.value,
                  });
                }}
                prefix={inputIncomeCostItem?.kursType === "IDR" ? "Rp " : "$ "}
              />
            </td>
          </tr>
          <tr>
            <td className="border p-2">Amount</td>
            <td className="border p-2">
              <NumericFormat
                value={inputIncomeCostItem?.totalAmount}
                customInput={Input}
                thousandSeparator
                disabled
                prefix={inputIncomeCostItem?.kursType === "IDR" ? "Rp " : "$ "}
              />
            </td>
          </tr>
        </table>
      </Modal>

      <ModalConfirmation
        open={modalType === "delete"}
        close={closeModal}
        save={handleDelete}
      />

      <Modal
        title="Warning"
        open={invalidBLModal}
        close={() => setinvalidBLModal(false)}
      >
        <div className="flex gap-x-4 items-center justify-center">
          <MdWarning className="text-5xl text-amber-400" />
          <p>Invalid BL Form...!!</p>
        </div>
      </Modal>

      <Toaster />
    </div>
  );
}
