"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Data } from "@/stores/master/airlines/model";
import { ColDef } from "ag-grid-community";
import { dateFormat } from "@/lib/utils";

import { useStore as useStoreShipmentOrder } from "@/stores/transactions/shipment-order/useStore";
import useStoreData from "@/hooks/general/useStoreData";

export const useTable = () => {
  const router = useRouter();
  const storeShipmentOrder = useStoreShipmentOrder();  
  const { data: dataShipmentOrder, pagination, loadData } = useStoreData(storeShipmentOrder);

  const [selectedData, setSelectedData] = useState<any>();

  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };

  const find = () => {
    setModalType("find");
  };
  const handleSaveModal = async (data: any) => {
    await storeShipmentOrder.create(data);
    router.push(
      `/transactions/shipment-order/${dataShipmentOrder.pop()?.id ?? "new"}`
    );

    // if (modalType === "edit") {
    //   store.update(data);
    // } else {
    //   store.create(data);
    // }
    // closeModal();
    // setSelectedData(new Data());
  };

  const handleDelete = () => {
    // if (selectedData?.id) {
    //   store.delete(selectedData.id);
    //   closeModal();
    //   setSelectedData(new Data());
    // }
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
    { field: "bookingConfirmation.bookingNumber", headerName: "Booking No" },
    { field: "loadStatus", headerName: "Load" },
    { field: "shipmentOrderStatus", headerName: "Status" },
    { field: "bookingConfirmation.principle.name", headerName: "Principle" },
    { field: "bookingConfirmation.shipper.name", headerName: "Shipper Name" },
    {
      field: "bookingConfirmation.bookingConfirmationDetail.agent.name",
      headerName: "Agent Name",
    },
    {
      field: "bookingConfirmation.consignee.name",
      headerName: "Consignee Name",
    },
    {
      field:
        "bookingConfirmation.bookingConfirmationDetail.estimateTimeDelivery",
      headerName: "ETD",
      filter: "agDateColumnFilter",
      valueFormatter: (p) => dateFormat(p.value),
    },
    {
      field:
        "bookingConfirmation.bookingConfirmationDetail.estimateTimeArrival",
      headerName: "ETA",
      valueFormatter: (p) => dateFormat(p.value),
    },
    { field: "airlineName", headerName: "First Feeder" },
    { field: "airlineName", headerName: "Second Feeder" },
    { field: "portDischarge.portName", headerName: "Delivery P.N" },
    { field: "blNumber", headerName: "HBL" },
    {
      field: "createdAt",
      headerName: "Entry Date",
      valueFormatter: (p) => dateFormat(p.value),
    },
  ]);

  const openEditPage = () => {
    console.log("selectedData", selectedData);
    router.push(`/transactions/shipment-order/${selectedData.id}`);
  };

  return {
    data: dataShipmentOrder,
    columnDefs,
    pagination,
    loadData,
    find,

    selectedData,
    setSelectedData,

    modalType,
    setModalType,
    closeModal,

    handleDelete,
    handleSaveModal,
    openEditPage,
  };
};
