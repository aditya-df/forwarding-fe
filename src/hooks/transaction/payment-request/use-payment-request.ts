"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useStore } from "@/stores/master/airlines/useStore";
import { Data } from "@/stores/master/airlines/model";
import { ColDef } from "ag-grid-community";
import { dateFormat } from "@/lib/utils";
import useStoreData from "@/hooks/general/useStoreData";
import { useStore as useStorePaymentRequest } from "@/stores/transactions/payment-request/useStore";
import html2pdf from "html2pdf.js";

export const useTable = () => {
  const store = useStore();
  const router = useRouter();
  const storePaymentRequest = useStorePaymentRequest();
  const {
    data: dataPaymentRequest,
    pagination,
    loadData,
    customPagination,
    setCustomPagination,
  } = useStoreData(storePaymentRequest);

  const [selectedData, setSelectedData] = useState<any>();
  useEffect(() => {
    if (selectedData != null) {
      pagination.setSelectedData(selectedData);
    }
  }, selectedData);

  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };
  const addNewPR = () => {
    openDetailPage();
  };

  const openDetailPage = async (id?: any) => {
    router.push(`/transactions/payment-request/${id ?? "new"}`);
  };

  const find = () => {
    setModalType("find");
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

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    {
      field: "isDeleted",
      headerName: "del",
      width: 100,
    },
    {
      field: "paymentRequestType",
      headerName: "Type",
      cellStyle: { textAlign: "center" },
    },
    {
      field: "isDeleted",
      headerName: "Acc Op Mgr",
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
      field: "combined",
      headerName: "Is Paid",
      cellDataType: "boolean",
      valueGetter: (params) => {
        return params.data.isPaidIDR || params.data.isPaidUSD ? true : false;
      },
    },
    { field: "costToCost", headerName: "Ctc" },
    { field: "airlineName", headerName: "PR no" },
    { field: "referenceNumber", headerName: "Reference" },
    { field: "shipmentOrder.shipmentOrderNumber", headerName: "Shipment No" },
    {
      field: "shipmentOrder.bookingConfirmation.principle.name",
      headerName: "Principle",
    },
    { field: "paidStatus", headerName: "Sts" },
    { field: "airlineName", headerName: "Appr By ACC" },
    { field: "airlineName", headerName: "Desc Cancel / Edit" },
    { field: "paymentTo", headerName: "Payment To" },
    { field: "totalPaymentUSD", headerName: "Payment USD" },
    { field: "totalPaymentIDR", headerName: "Payment IDR" },
    { field: "airlineName", headerName: "Date Print" },
    { field: "shipmentOrder.name", headerName: "Customer" },
    { field: "airlineName", headerName: "Rate" },
    { field: "airlineName", headerName: "Date Rate" },
    {
      field: "createdAt",
      headerName: "Entry Date",
      valueFormatter: (p) => dateFormat(p.value),
    },
    { field: "airlineName", headerName: "Prepared By" },
    { field: "airlineName", headerName: "Printing" },
  ]);

  const generatePDF = async (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    html2pdf()
      .from(element)
      .set({
        margin: [0.3, 0.4],
        filename: id.split("-")[0] + ".pdf",
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "legal", orientation: "portrait" },
      })
      .toPdf()
      .save();
  };

  return {
    data: dataPaymentRequest,
    columnDefs,
    pagination,
    customPagination,
    setCustomPagination,
    loadData,
    find,
    addNewPR,
    openDetailPage,

    selectedData,
    setSelectedData,

    modalType,
    setModalType,
    closeModal,

    handleDelete,
    generatePDF,
  };
};
