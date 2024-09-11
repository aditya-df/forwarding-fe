"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useStore } from "@/stores/master/airlines/useStore";
import { Data } from "@/stores/master/airlines/model";
import { ColDef } from "ag-grid-community";
import { dateFormat } from "@/lib/utils";

export const useTable = () => {
  const store = useStore();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [selectedData, setSelectedData] = useState<any>();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);

  const reload = () => {
    store.getList({ page, limit });
  };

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
  const handleSaveModal = (data: any) => {
    router.push(`/transactions/shipment-order/${data.id ?? "abc"}`);

    // if (modalType === "edit") {
    //   store.update(data);
    // } else {
    //   store.create(data);
    // }
    // closeModal();
    // setSelectedData(new Data());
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
    { field: "id", headerName: "Type", cellStyle: { textAlign: "center" } },
    { field: "airlineCode", headerName: "Ctc" },
    { field: "airlineName", headerName: "PR no" },
    { field: "airlineName", headerName: "Reference" },
    { field: "airlineName", headerName: "Shipment No" },
    { field: "airlineName", headerName: "Principle" },
    { field: "airlineName", headerName: "Sts" },
    { field: "airlineName", headerName: "Appr By ACC" },
    { field: "airlineName", headerName: "Desc Cancel / Edit" },
    { field: "airlineName", headerName: "Payment To" },
    { field: "airlineName", headerName: "Payment USD" },
    { field: "airlineName", headerName: "Payment IDR" },
    { field: "airlineName", headerName: "Date Print" },
    { field: "airlineName", headerName: "Customer" },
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

  return {
    data: store.data,
    columnDefs,
    loading,
    reload,
    find,

    addNewPR,
    openDetailPage,

    selectedData,
    setSelectedData,

    modalType,
    setModalType,
    closeModal,

    handleDelete,
    handleSaveModal,
  };
};
