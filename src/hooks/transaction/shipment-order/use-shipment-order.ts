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
    { field: "id", headerName: "Shipment", cellStyle: { textAlign: "center" } },
    { field: "airlineCode", headerName: "Booking No" },
    { field: "airlineName", headerName: "Load" },
    { field: "airlineName", headerName: "Status" },
    { field: "airlineName", headerName: "Principle" },
    { field: "airlineName", headerName: "Shipper Name" },
    { field: "airlineName", headerName: "Agent Name" },
    { field: "airlineName", headerName: "Consignee Name" },
    { field: "airlineName", headerName: "ETD" },
    { field: "airlineName", headerName: "ETA" },
    { field: "airlineName", headerName: "First Feeder" },
    { field: "airlineName", headerName: "Second Feeder" },
    { field: "airlineName", headerName: "Delivery P.N" },
    { field: "airlineName", headerName: "HBL" },
    {
      field: "createdAt",
      headerName: "Entry Date",
      valueFormatter: (p) => dateFormat(p.value),
    },
  ]);

  return {
    data: store.data,
    columnDefs,
    loading,
    reload,
    find,

    selectedData,
    setSelectedData,

    modalType,
    setModalType,
    closeModal,

    handleDelete,
    handleSaveModal,
  };
};
