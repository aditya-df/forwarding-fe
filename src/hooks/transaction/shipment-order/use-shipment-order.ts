"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Data } from "@/stores/master/airlines/model";
import { ColDef } from "ag-grid-community";
import { dateFormat } from "@/lib/utils";

import { useStore as useStoreShipmentOrder } from "@/stores/transactions/shipment-order/useStore";
import useStoreData from "@/hooks/general/useStoreData";
import { toast } from "@/components/ui/use-toast";

export const useTable = () => {
  const router = useRouter();
  const storeShipmentOrder = useStoreShipmentOrder();
  const {
    data: dataShipmentOrder,
    pagination,
    loadData,
  } = useStoreData(storeShipmentOrder);

  const [selectedData, setSelectedData] = useState<any>();

  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };

  const find = () => {
    setModalType("find");
  };
  const handleSaveModal = async (data: any) => {
    const response = await storeShipmentOrder.create(data);
    router.push(`/transactions/shipment-order/${response.id ?? "new"}`);
  };

  const handleDelete = () => {
    if (selectedData?.id) {
      storeShipmentOrder.delete(selectedData.id);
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
    { field: "shipmentOrderNumber", headerName: "Shipment", cellStyle: { textAlign: "center" } },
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
    {
      field: "shipmentVesselDetail",
      headerName: "First Feeder",
      valueFormatter: (p) => p.value?.[0]?.vessel?.vesselName,
    },
    {
      field: "shipmentVesselDetail",
      headerName: "Second Feeder",
      valueFormatter: (p) => p.value?.[0]?.vessel?.vesselName,
    },
    { field: "portDischarge.portName", headerName: "Delivery P.N" },
    { field: "blNumber", headerName: "HBL" },
    {
      field: "createdAt",
      headerName: "Entry Date",
      valueFormatter: (p) => dateFormat(p.value),
    },
  ]);

  const openEditPage = () => {
    setModalType("edit");
    if (selectedData?.id) {
      router.push(`/transactions/shipment-order/${selectedData.id}`);
    }
  };
  
  useEffect(() => {
    if (pagination.error) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        duration: 30000,
        description: pagination.errorData.message
      });
    }
  }, [pagination.error]);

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
