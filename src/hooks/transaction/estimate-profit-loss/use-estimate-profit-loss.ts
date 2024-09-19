"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Data } from "@/stores/master/airlines/model";
import { ColDef } from "ag-grid-community";
import { dateFormat, formatCurrencyIDR, formatCurrencyUSD } from "@/lib/utils";

import { useStore as useStoreEstimateProfitLoss } from "@/stores/transactions/estimate-profit-loss/useStore";
import useStoreData from "@/hooks/general/useStoreData";

export const useTable = () => {
  const router = useRouter();
  const storeEstimateProfitLoss = useStoreEstimateProfitLoss();
  const {
    data: dataEstimateProfitLoss,
    pagination,
    loadData,
    customPagination,
    setCustomPagination,
  } = useStoreData(storeEstimateProfitLoss);

  const [selectedData, setSelectedData] = useState<any>();

  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };

  const addNewEPL = () => {
    openDetailPage();
  };

  const openDetailPage = async (id?: any) => {
    router.push(`/transactions/estimate-profit-loss/${id ?? "new"}`);
  };

  const handleDelete = () => {
    if (selectedData?.id) {
      storeEstimateProfitLoss.delete(selectedData.id);
      closeModal();
      setSelectedData(new Data());
    }
  };

  useEffect(() => {
    if (modalType === "create") {
      setSelectedData(new Data());
    }
  }, [modalType]);

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    {
      field: "isDeleted",
      headerName: "del",
      width: 100,
      cellDataType: "text",
      valueFormatter: (params) => (params.value ? "X" : ""),
    },
    {
      field: "isDeleted",
      headerName: "Acc Sales",
      width: 100,
      cellDataType: "boolean",
      valueFormatter: (params) => (params.value ? "X" : ""),
    },
    {
      field: "isDeleted",
      headerName: "Acc Finance",
      width: 100,
      cellDataType: "boolean",
      valueFormatter: (params) => (params.value ? "X" : ""),
    },
    {
      field: "isDeleted",
      headerName: "Acc GM",
      width: 100,
      cellDataType: "boolean",
      valueFormatter: (params) => (params.value ? "X" : ""),
    },
    {
      field: "shipmentOrder.shipmentOrderNumber",
      headerName: "Shipment",
      cellStyle: { textAlign: "center" },
    },
    {
      field: "shipmentOrder.bookingConfirmation.bookingConfirmationDetail",
      headerName: "ETD/ETA",
      filter: "agDateColumnFilter",
      valueFormatter: (p) =>
        `${
          p.value?.estimateTimeDelivery &&
          dateFormat(p.value?.estimateTimeDelivery)
        } - ${
          p.value?.estimateTimeArrival &&
          dateFormat(p.value?.estimateTimeArrival)
        }`,
    },
    {
      field: "shipmentOrder.bookingConfirmation.principle.name",
      headerName: "Principle By",
    },
    {
      field: "totalUSD",
      headerName: "Estimate in USD",
      valueFormatter: (p) => formatCurrencyUSD(p.value),
    },
    {
      field: "totalIDR",
      headerName: "Estimate in IDR",
      valueFormatter: (p) => formatCurrencyIDR(p.value),
    },
    {
      field: "estimateShipperUSD",
      headerName: "Est Shipper in USD",
      valueFormatter: (p) => formatCurrencyUSD(p.value),
    },
    {
      field: "estimateShipperIDR",
      headerName: "Est Shipper in IDR",
      valueFormatter: (p) => formatCurrencyIDR(p.value),
    },
    {
      field: "estimateAgentUSD",
      headerName: "Est Agent in USD",
      valueFormatter: (p) => formatCurrencyUSD(p.value),
    },
    {
      field: "estimateAgentIDR",
      headerName: "Est Agent in IDR",
      valueFormatter: (p) => formatCurrencyIDR(p.value),
    },
    {
      field: "",
      headerName: "Close",
    },
    {
      field: "",
      headerName: "Printing",
    },
    {
      field: "",
      headerName: "Print Date",
    },
    {
      field: "createdAt",
      headerName: "Entry Date",
      valueFormatter: (p) => dateFormat(p.value),
    },
    {
      field: "",
      headerName: "User",
    },
  ]);

  const openEditPage = () => {
    setModalType("edit");
    if (selectedData?.id) {
      openDetailPage(selectedData?.id);
    }
  };

  return {
    data: dataEstimateProfitLoss,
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
    openEditPage,
  };
};
