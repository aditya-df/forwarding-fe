/* eslint-disable react/no-unescaped-entities */
"use client";
import html2pdf from "html2pdf.js";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import { ColDef } from "ag-grid-community";

import { IoMdPrint } from "react-icons/io";
import { MdClose, MdWarning } from "react-icons/md";
import { CalendarIcon, CheckIcon, FileIcon } from "@radix-ui/react-icons";
import {
  FaAngleLeft,
  FaAngleRight,
  FaAnglesLeft,
  FaAnglesRight,
} from "react-icons/fa6";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import TitleContainer from "@/components/layouts/TitledContainer";
import ModalSubHeader from "@/components/widget/modal/subHeader";
import ModalTable from "@/components/widget/modal/modalTable";
import Table from "@/components/layouts/table";
import Modal from "@/components/widget/modal/modal";

import { useStore as useStoreShipmentOrder } from "@/stores/transactions/shipment-order/useStore";
import {
  DataShipmentContainerDetail,
  DataShipmentContainerInfo,
  DataShipmentDescriptionDetail,
  Data as DataShipmentOrder,
  DataShipmentTransporterDetail,
  ShipmentVesselDetail,
} from "@/stores/transactions/shipment-order/model";
import {
  ContainerSize,
  ContainerStatus,
  ContainerStatusInfo,
  JobCategory,
  JobType,
  LoadStatus,
  PrintSetting,
  TypeOfService,
  TypeTransporter,
  VesselType,
} from "@/stores/transactions/shipment-order/enum";

import { useStore as useStorePrinciples } from "@/stores/master/principles/useStore";
import { Data as DataPrinciples } from "@/stores/master/principles/model";

import {
  ContainerType,
  Data as DataBookingConfirmation,
  PackageType,
} from "@/stores/transactions/booking-confirmation/model";

import { useStore as useStorePorts } from "@/stores/master/ports/useStore";
import { Data as DataPort } from "@/stores/master/ports/model";

import { useStore as useStoreCities } from "@/stores/master/cities/useStore";
import { Data as DataCity } from "@/stores/master/cities/model";

import { useStore as useStoreVessel } from "@/stores/master/vessels/useStore";
import { Data as DataVessel } from "@/stores/master/vessels/model";

import { useStore as useStoreBillOfLading } from "@/stores/master/billOfLadings/useStore";
import { Data as DataBillOfLading } from "@/stores/master/billOfLadings/model";

import { useStore as useStoreContact } from "@/stores/master/contacts/useStore";
import { Data as DataContact } from "@/stores/master/contacts/model";

import { cn, generateUUID } from "@/lib/utils";
import useStoreData from "@/hooks/general/useStoreData";
import { NumericFormat } from "react-number-format";
import { toast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";

import BL from "@/components/pdf/shipment-order/bl";
import SI from "@/components/pdf/shipment-order/si";
import DO from "@/components/pdf/shipment-order/do";
import SA from "@/components/pdf/shipment-order/sa";
import TLX from "@/components/pdf/shipment-order/tlx";
import { LoadingSubmit } from "@/components/widget/global/loading-submit";
import ModalConfirmation from "@/components/widget/modal/modalConfirmation";

export default function DetailShipmentOrder() {
  const params = useParams();
  const { id } = params;

  const shipmentOrderStore = useStoreShipmentOrder();
  const {
    selectedData: selectedShipmentOrder,
    error,
    errorData,
  } = shipmentOrderStore;
  const [mutatedData, setMutatedData] = useState(new DataShipmentOrder());

  const principlesStore = useStorePrinciples();
  const { data: principlesData } = principlesStore;

  const {
    data: portsData,
    pagination: portsPagination,
    customPagination: portsCustomPagination,
    setCustomPagination: portsSetCustomPagination,
  } = useStoreData(useStorePorts());
  const [portOfDischargeModal, setPortOfDischargeModal] = useState(false);
  const [portOfLoadingModal, setPortOfLoadingModal] = useState(false);
  const [portColumn, setPortColumn] = useState<ColDef[]>([
    { field: "code", headerName: "Code", cellStyle: { textAlign: "center" } },
    { field: "portName", headerName: "Name" },
  ]);

  const setPortOfDischarge = (port: DataPort) => {
    if (port && port.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        portDischarge: port,
        portDischargeId: port.id,
      });
      setPortOfDischargeModal(false);
    }
  };
  const setPortOfLoading = (port: DataPort) => {
    if (port && port.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        portLoading: port,
        portLoadingId: port.id,
      });
      setPortOfLoadingModal(false);
    }
  };

  const {
    data: citiesData,
    pagination: citiesPagination,
    customPagination: citiesCustomPagination,
    setCustomPagination: citiesSetCustomPagination,
  } = useStoreData(useStoreCities());
  const [placeOfReceiptModal, setPlaceOfReceiptModal] = useState(false);
  const [placeOfDeliveryModal, setPlaceOfDeliveryModal] = useState(false);
  const [cityColumn, setCityColumn] = useState<ColDef[]>([
    { field: "id", headerName: "Code", cellStyle: { textAlign: "center" } },
    { field: "name", headerName: "Name" },
    { field: "internationalCode", headerName: "Int" },
  ]);
  const setPlaceOfReceipt = (city: DataCity) => {
    if (city && city.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        receipt: city,
        receiptId: city.id,
      });
      setPlaceOfReceiptModal(false);
    }
  };
  const setPlaceOfDelivery = (city: DataCity) => {
    if (city && city.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        delivery: city,
        deliveryId: city.id,
      });
      setPlaceOfDeliveryModal(false);
    }
  };

  const addVessel = () => {
    setMutatedData({
      ...mutatedData,
      shipmentVesselDetail:
        mutatedData.shipmentVesselDetail &&
        mutatedData.shipmentVesselDetail?.length > 0
          ? [
              ...mutatedData.shipmentVesselDetail,
              {
                ...ShipmentVesselDetail.getInstance({
                  vessel:
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.vessel,
                }),
              },
            ]
          : [
              {
                ...ShipmentVesselDetail.getInstance({
                  vessel:
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.vessel,
                }),
              },
            ],
    });
  };
  const editVesselData = (index: number, key: string, value: any) => {
    const newData = mutatedData.shipmentVesselDetail?.map((item, itemIndex) => {
      if (itemIndex === index) {
        return {
          ...item,
          [key]: value,
        };
      }
      return item;
    });

    setMutatedData((prevData) => ({
      ...prevData,
      shipmentVesselDetail: newData,
    }));
  };
  const removeVesselData = (index: number) => {
    const newData = mutatedData.shipmentVesselDetail?.filter(
      (item, itemIndex) => itemIndex !== index
    );
    setMutatedData({
      ...mutatedData,
      shipmentVesselDetail: newData,
    });
  };
  const {
    data: vesselsData,
    pagination: vesselsPagination,
    customPagination: vesselsCustomPagination,
    setCustomPagination: vesselsSetCustomPagination,
  } = useStoreData(useStoreVessel());
  const [vesselModal, setVesselModal] = useState(false);
  const [vesselColumn, setVesselColumn] = useState<ColDef[]>([
    {
      field: "internationalCode",
      headerName: "Code",
      cellStyle: { textAlign: "center" },
    },
    { field: "vesselName", headerName: "Name" },
  ]);

  const setVessel = (id: number, vessel: DataVessel) => {
    if (vessel && vessel.id !== undefined) {
      editVesselData(id, "vessel", vessel);
      setVesselModal(false);
    }
  };

  const [cityVesselModal, setCityVesselModal] = useState(false);
  const setCityVessel = (id: number, city: DataCity) => {
    if (city && city.id !== undefined) {
      editVesselData(id, "city", city);
      setCityVesselModal(false);
    }
  };

  const [openAgentModal, setOpenAgentModal] = useState(false);
  const [ssLineModal, setSsLineModal] = useState(false);
  const setSsline = (carrier: DataContact) => {
    if (
      carrier &&
      carrier.id !== undefined &&
      mutatedData.bookingConfirmation
    ) {
      setMutatedData({
        ...mutatedData,
        bookingConfirmation: {
          ...mutatedData.bookingConfirmation,
          bookingConfirmationDetail: {
            ...mutatedData.bookingConfirmation.bookingConfirmationDetail,
            carrier,
          },
        },
      });
      setSsLineModal(false);
    }
  };
  const [emklModal, setemklModal] = useState(false);
  const setEmkl = (emkl: DataContact) => {
    if (emkl && emkl.id !== undefined && mutatedData.bookingConfirmation) {
      setMutatedData({
        ...mutatedData,
        bookingConfirmation: {
          ...mutatedData.bookingConfirmation,
          bookingConfirmationDetail: {
            ...mutatedData.bookingConfirmation.bookingConfirmationDetail,
            emkl,
          },
        },
      });
      setemklModal(false);
    }
  };
  const [depoModal, setdepoModal] = useState(false);
  const setDepo = (depo: DataContact) => {
    if (depo && depo.id !== undefined && mutatedData.bookingConfirmation) {
      setMutatedData({
        ...mutatedData,
        bookingConfirmation: {
          ...mutatedData.bookingConfirmation,
          bookingConfirmationDetail: {
            ...mutatedData.bookingConfirmation.bookingConfirmationDetail,
            depo,
          },
        },
      });
      setdepoModal(false);
    }
  };
  const [transporterModal, settransporterModal] = useState(false);
  const setTransporter = (transporter: DataContact) => {
    if (
      transporter &&
      transporter.id !== undefined &&
      mutatedData.bookingConfirmation
    ) {
      setMutatedData({
        ...mutatedData,
        bookingConfirmation: {
          ...mutatedData.bookingConfirmation,
          bookingConfirmationDetail: {
            ...mutatedData.bookingConfirmation.bookingConfirmationDetail,
            transporter,
          },
        },
      });
      settransporterModal(false);
    }
  };

  const [blModal, setblModal] = useState(false);
  const [blColumn, setblColumn] = useState<ColDef[]>([
    { field: "id", headerName: "BLNo", cellStyle: { textAlign: "center" } },
    { field: "fromCode", headerName: "BLFormCode" },
    { field: "fromName", headerName: "BLFormName" },
  ]);
  const {
    data: billOfLadingData,
    pagination: billOfLadingPagination,
    customPagination: billOfLadingCustomPagination,
    setCustomPagination: billOfLadingSetCustomPagination,
  } = useStoreData(useStoreBillOfLading());
  const setBillOfLading = (billOfLading: DataBillOfLading) => {
    if (billOfLading && billOfLading.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        billOfLading,
        billOfLadingId: parseInt(billOfLading.id),
      });
      setblModal(false);
    }
  };

  const [contactColumn, setContactColumn] = useState<ColDef[]>([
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
  ]);
  const [shipperInstructionModal, setShipperInstructionModal] = useState(false);
  const {
    data: contactsData,
    pagination: contactsPagination,
    customPagination: contactsCustomPagination,
    setCustomPagination: contactsSetCustomPagination,
  } = useStoreData(useStoreContact());

  const [agentModal, setagentModal] = useState(false);
  const setAgentBL = (agent: DataContact) => {
    if (agent && agent.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        shipmentInstructionDetail: {
          ...mutatedData.shipmentInstructionDetail,
          agent,
          agentId: parseInt(agent.id),
          agentAddress: agent?.contactAddress?.[0].address || "",
        },
      });
      setagentModal(false);
    }
  };

  const [shipperModal, setshipperModal] = useState(false);
  const setShipperBL = (shipper: DataContact) => {
    if (shipper && shipper.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        blShipper: shipper,
        blShipperId: parseInt(shipper.id),
        blShipperAddress: shipper?.contactAddress?.[0].address || "",
      });
      setshipperModal(false);
    }
  };
  const [consigneeModal, setconsigneeModal] = useState(false);
  const setConsigneeBL = (consignee: DataContact) => {
    if (consignee && consignee.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        blConsignee: consignee,
        blConsigneeId: parseInt(consignee.id),
        blConsigneeAddress: consignee?.contactAddress?.[0].address || "",
      });
      setconsigneeModal(false);
    }
  };
  const setShipperInstruction = (shipper: DataContact) => {
    if (shipper && shipper.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        shipmentInstructionDetail: {
          ...mutatedData.shipmentInstructionDetail,
          shipper,
          shipperId: parseInt(shipper.id),
          shipperAddress: shipper?.contactAddress?.[0].address || "",
        },
      });
      setShipperInstructionModal(false);
    }
  };
  const [consigneeInstructionModal, setConsigneeInstructionModal] =
    useState(false);
  const setConsigneeInstruction = (consignee: DataContact) => {
    if (consignee && consignee.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        shipmentInstructionDetail: {
          ...mutatedData.shipmentInstructionDetail,
          consignee,
          consigneeId: parseInt(consignee.id),
          consigneeAddress: consignee?.contactAddress?.[0].address || "",
        },
      });
      setConsigneeInstructionModal(false);
    }
  };
  const [partyInstructionModal, setPartyInstructionModal] = useState(false);
  const setPartyInstruction = (party: DataContact) => {
    if (party && party.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        shipmentInstructionDetail: {
          ...mutatedData.shipmentInstructionDetail,
          party,
          partyId: parseInt(party.id),
          partyAddress: party?.contactAddress?.[0].address || "",
          partyName: party.name,
        },
      });
      setPartyInstructionModal(false);
    }
  };

  const [containerShipmentOrderColumn, setcontainerShipmentOrderColumn] =
    useState<ColDef[]>([
      {
        field: "containerNumber",
        headerName: "Container No.",
        cellStyle: { textAlign: "center" },
      },
      { field: "sealNumber", headerName: "Seal No" },
      { field: "containerSize", headerName: "Size" },
      { field: "containerType", headerName: "Type" },
      { field: "grossWeight", headerName: "Gross Weight" },
      { field: "netWeight", headerName: "Net Weight" },
      { field: "cbmValue", headerName: "CBM" },
      { field: "commodity", headerName: "Commodity" },
      { field: "numberOfPieces", headerName: "No of Pieces" },
      { field: "packagingType", headerName: "Packaging" },
      { field: "partOf", headerName: "Part Of" },
      { field: "airlineName", headerName: "Option" },
    ]);
  const [inputShipmentContainer, setInputShipmentContainer] = useState({
    ...DataShipmentContainerDetail.getInstance(),
  });
  const addShipmentContainer = () => {
    setMutatedData({
      ...mutatedData,
      shipmentContainerDetail: mutatedData.shipmentContainerDetail
        ? [...mutatedData.shipmentContainerDetail, inputShipmentContainer]
        : [inputShipmentContainer],
    });
    console.log(DataShipmentContainerDetail.getInstance());
    setInputShipmentContainer({
      cbmValue: 0,
      commodity: "",
      containerNumber: "",
      containerSize: undefined,
      containerType: undefined,
      grossWeight: 0,
      netWeight: 0,
      numberOfPieces: 0,
      packagingType: undefined,
      partOf: "",
      sealNumber: "",
    });
  };

  const [freightCollectModal, setFreightCollectModal] = useState(false);
  const setFreightCollect = (port: DataPort) => {
    if (port && port.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        freightOBLCollect: port,
        freightOBLCollectId: port.id,
      });
      setFreightCollectModal(false);
    }
  };

  const [payableOblModal, setPayableOblModal] = useState(false);
  const setPayableObl = (payable: DataContact) => {
    if (payable && payable.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        payableOBLBy: payable,
        payableOBLById: parseInt(payable.id),
      });
      setPayableOblModal(false);
    }
  };
  const [freightCollectHblModal, setFreightCollectHblModal] = useState(false);
  const setFreightCollectHbl = (port: DataPort) => {
    if (port && port.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        freightHBLCollect: port,
        freightHBLCollectId: port.id,
      });
      setFreightCollectHblModal(false);
    }
  };

  const [payableHblModal, setPayableHblModal] = useState(false);
  const setPayableHbl = (shipper: DataContact) => {
    if (shipper && shipper.id !== undefined) {
      setMutatedData({
        ...mutatedData,
        payableHBLBy: shipper,
        payableHBLById: parseInt(shipper.id),
      });
      setPayableHblModal(false);
    }
  };

  const [transporterColumn, setTransporterColumn] = useState<ColDef[]>([
    { field: "type", headerName: "Type", cellStyle: { textAlign: "center" } },
    {
      field: "quantity",
      headerName: "Quantity",
      cellStyle: { textAlign: "center" },
    },
    { field: "remarks", headerName: "Remarks" },
  ]);
  const [inputShipmentTransporter, setInputShipmentTransporter] = useState({
    ...DataShipmentTransporterDetail.getInstance(),
  });
  const addShipmentTransporter = () => {
    setMutatedData({
      ...mutatedData,
      shipmentTransporterDetail: mutatedData.shipmentTransporterDetail
        ? [...mutatedData.shipmentTransporterDetail, inputShipmentTransporter]
        : [inputShipmentTransporter],
    });
    setInputShipmentTransporter({
      ...DataShipmentTransporterDetail.getInstance(),
    });
  };

  const [containerColumn, setContainerColumn] = useState<ColDef[]>([
    {
      field: "containerNumber",
      headerName: "Container No",
      cellStyle: { textAlign: "center" },
    },
    {
      field: "size",
      headerName: "Size / Type",
      cellStyle: { textAlign: "center" },
    },
    { field: "containerStatus", headerName: "Status" },
    { field: "vessel.vesselName", headerName: "Vessel" },
    { field: "port.portName", headerName: "Port" },
    { field: "airport.airportName", headerName: "Airport" },
    { field: "city.name", headerName: "Current Loc" },
    { field: "description", headerName: "Description" },
  ]);
  const [inputShipmentContainerInfo, setInputShipmentContainerInfo] = useState({
    ...DataShipmentContainerInfo.getInstance(),
  });
  const addShipmentContainerInfo = () => {
    setMutatedData({
      ...mutatedData,
      shipmentContainerInfo: mutatedData.shipmentContainerInfo
        ? mutatedData.shipmentContainerInfo
            .map((item) =>
              item.id === inputShipmentContainerInfo.id
                ? inputShipmentContainerInfo
                : item
            )
            .concat(
              inputShipmentContainerInfo.id
                ? []
                : [{ ...inputShipmentContainerInfo, id: generateUUID() }]
            )
        : [{ ...inputShipmentContainerInfo, id: generateUUID() }],
    });
    setInputShipmentContainerInfo({
      ...DataShipmentContainerInfo.getInstance(),
    });
    setcontainerInfoModal(false);
  };
  const [containerNumberModal, setcontainerNumberModal] = useState(false);
  const setContainerNumber = (shipper: DataShipmentContainerDetail) => {
    if (shipper) {
      setInputShipmentContainerInfo({
        ...inputShipmentContainerInfo,
        containerNumber: shipper?.containerNumber,
        sealNumber: shipper.sealNumber,
        size: shipper.containerSize?.toString(),
        quantity: shipper.numberOfPieces,
      });
      setcontainerNumberModal(false);
    }
  };
  const [vesselContainerInfoModal, setvesselContainerInfoModal] =
    useState(false);
  const setvesselContainerInfo = (vessel: DataVessel) => {
    if (vessel && vessel.id !== undefined) {
      setInputShipmentContainerInfo({
        ...inputShipmentContainerInfo,
        vessel,
        vesselId: parseInt(vessel.id),
      });
      setvesselContainerInfoModal(false);
    }
  };
  const [cityContainerInfoModal, setcityContainerInfoModal] = useState(false);
  const setcityContainerInfo = (city: DataCity) => {
    if (city && city.id !== undefined) {
      setInputShipmentContainerInfo({
        ...inputShipmentContainerInfo,
        city,
        cityId: parseInt(city.id),
      });
      setcityContainerInfoModal(false);
    }
  };

  const {
    data: airportsData,
    pagination: airportsPagination,
    customPagination: airportsCustomPagination,
    setCustomPagination: airportsSetCustomPagination,
  } = useStoreData(useStoreBillOfLading());
  const [airportColumn, setAirportColumn] = useState<ColDef[]>([
    {
      field: "code",
      headerName: "Code",
      cellStyle: { textAlign: "center" },
    },
    { field: "portName", headerName: "Name" },
    { field: "city.name", headerName: "City" },
  ]);
  const [airportContainerInfoModal, setairportContainerInfoModal] =
    useState(false);
  const setairportContainerInfo = (port: DataPort) => {
    if (port && port.id !== undefined) {
      setInputShipmentContainerInfo({
        ...inputShipmentContainerInfo,
        port: port,
        portId: parseInt(port.id),
      });
      setairportContainerInfoModal(false);
    }
  };

  const addDescription = () => {
    setMutatedData({
      ...mutatedData,
      shipmentDescriptionDetail: mutatedData.shipmentDescriptionDetail
        ? [
            ...mutatedData.shipmentDescriptionDetail,
            { ...DataShipmentDescriptionDetail.getInstance() },
          ]
        : [{ ...DataShipmentDescriptionDetail.getInstance() }],
    });
  };
  const [shipmentDescriptionColumn, setshipmentDescriptionColumn] = useState<
    ColDef[]
  >([
    {
      field: "markNumber",
      headerName: "Mark & Number",
      cellStyle: { textAlign: "center" },
      editable: true,
      filter: false,
      floatingFilter: false,
    },
    {
      field: "typePackage",
      headerName: "Number & Type Packages",
      cellStyle: { textAlign: "center" },
      editable: true,
      filter: false,
      floatingFilter: false,
    },
    {
      field: "descriptionGoods",
      headerName: "Description of Goods",
      editable: true,
      filter: false,
      floatingFilter: false,
    },
    {
      field: "grossWeight",
      headerName: "Gross Weight",
      editable: true,
      filter: false,
      floatingFilter: false,
    },
    {
      field: "measurement",
      headerName: "Measurement",
      editable: true,
      filter: false,
      floatingFilter: false,
    },
  ]);

  const [containerInfoModal, setcontainerInfoModal] = useState(false);
  const [invalidBLModal, setinvalidBLModal] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const router = useRouter();
  const close = () => {
    router.push(`/transactions/shipment-order`);
  };
  const [agentColumn, setAgentColumn] = useState<ColDef[]>([
    { field: "id", headerName: "Id", cellStyle: { textAlign: "center" } },
    { field: "id", headerName: "Code", cellStyle: { textAlign: "center" } },
    { field: "airlineCode", headerName: "Name" },
    { field: "airlineName", headerName: "Address" },
  ]);
  const [shipperColumn, setShipperColumn] = useState<ColDef[]>([
    { field: "id", headerName: "Code", cellStyle: { textAlign: "center" } },
    { field: "airlineCode", headerName: "Name" },
    { field: "airlineName", headerName: "Address" },
  ]);

  const containerSmall = useMemo(() => {
    return (
      mutatedData.shipmentContainerDetail?.filter(
        (item) => item.containerSize === ContainerSize.SMALL
      ).length ?? 0
    );
  }, [mutatedData]);
  const containerMedium = useMemo(() => {
    return (
      mutatedData.shipmentContainerDetail?.filter(
        (item) => item.containerSize === ContainerSize.MEDIUM
      ).length ?? 0
    );
  }, [mutatedData]);
  const containerLarge = useMemo(() => {
    return (
      mutatedData.shipmentContainerDetail?.filter(
        (item) => item.containerSize === ContainerSize.LARGE
      ).length ?? 0
    );
  }, [mutatedData]);

  const handleSaveModal = async () => {
    if (
      !mutatedData.shipmentVesselDetail?.some(
        (vessel) => vessel.vesselType === VesselType.FEEDER
      )
    ) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        duration: 30000,
        description: "Please fill in the feeder vessel.",
      });
      return;
    }
    await shipmentOrderStore.update(mutatedData);

    if (!error) {
      toast({
        title: "Updated Successfully",
        description: "Your shipment order has been updated.",
      });
      // window.location.reload();
    }
  };

  useEffect(() => {
    if (errorData) {
      const errorMessage = errorData.result.map((error: any) => {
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
  }, [errorData]);

  useEffect(() => {
    principlesStore.getList({ page: 1, limit: 100 });
    if (typeof id === "string") {
      shipmentOrderStore.getDetail(id);
    }
  }, [id]);
  const [volumeType, setVolumeType] = useState("");
  useEffect(() => {
    if (selectedShipmentOrder) {
      const arr = selectedShipmentOrder?.shipmentOrderNumber?.split(".");
      let code = arr?.shift();
      let volumeInvoice;
      const volumeTypes = {
        lengthValue: "GP",
        widthValue: "HC",
        cbmValue: "CBM",
        kgsValue: "KGS",
        collieValue: "Collie",
      };

      const bookingConfirmationDetail =
        selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail;

      if (bookingConfirmationDetail) {
        for (const [key, value] of Object.entries(volumeTypes)) {
          if (
            key in bookingConfirmationDetail &&
            bookingConfirmationDetail[
              key as keyof typeof bookingConfirmationDetail
            ]
          ) {
            volumeInvoice =
              bookingConfirmationDetail[
                key as keyof typeof bookingConfirmationDetail
              ];
            setVolumeType(value);
            break;
          }
        }
      }

      setMutatedData({
        ...selectedShipmentOrder,
        actualTimeArrival: selectedShipmentOrder?.actualTimeArrival
          ? selectedShipmentOrder.actualTimeArrival
          : format(new Date(), "yyyy-MM-dd"),
        actualTimeDelivery: selectedShipmentOrder?.actualTimeDelivery
          ? selectedShipmentOrder.actualTimeDelivery
          : format(new Date(), "yyyy-MM-dd"),
        issueDate: selectedShipmentOrder?.issueDate
          ? selectedShipmentOrder.issueDate
          : format(new Date(), "yyyy-MM-dd"),
        loadStatus: selectedShipmentOrder?.bookingConfirmation
          ?.bookingConfirmationDetail?.volumeType as LoadStatus,
        volumeBL:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.volumeType || "",
        volumeInvoice,

        portDischarge:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portDischarge,
        portDischargeId:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portDischarge?.id,
        portLoading:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portLoading,
        portLoadingId:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portLoading?.id,

        receipt:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.receipt,
        delivery:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.delivery,

        shipmentDescriptionDetail:
          selectedShipmentOrder?.shipmentDescriptionDetail
            ? selectedShipmentOrder.shipmentDescriptionDetail
            : [{ ...DataShipmentDescriptionDetail.getInstance() }],
        shipmentInstructionDetail: {
          ...selectedShipmentOrder?.shipmentInstructionDetail,
          shippingInstructionRef: `SI/${arr?.join(".")}/${code}/${format(
            new Date(),
            "yyyy"
          )}`,
          shipper: selectedShipmentOrder?.bookingConfirmation?.shipper,
          shipperAddress:
            selectedShipmentOrder?.bookingConfirmation?.shipper
              ?.contactAddress?.[0].address || "",
          consignee: selectedShipmentOrder?.bookingConfirmation?.consignee,
          consigneeAddress:
            selectedShipmentOrder?.bookingConfirmation?.consignee
              ?.contactAddress?.[0].address || "",
          party: selectedShipmentOrder?.bookingConfirmation?.bookingParty,
          partyAddress:
            selectedShipmentOrder?.bookingConfirmation?.bookingParty
              ?.contactAddress?.[0].address || "",
        },
      });
    }
  }, [selectedShipmentOrder]);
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

  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };
  const handleDelete = () => {
    if (inputShipmentContainerInfo?.id) {
      setMutatedData({
        ...mutatedData,
        shipmentContainerInfo: mutatedData.shipmentContainerInfo
          ? mutatedData.shipmentContainerInfo.filter(
              (item) => item.id !== inputShipmentContainerInfo.id
            )
          : [],
      });
      setInputShipmentContainerInfo({
        ...DataShipmentContainerInfo.getInstance(),
      });
      closeModal();
    }
  };

  return (
    <div className="p-4">
      {isLoading && <LoadingSubmit />}
      <TitleContainer
        title={`Shipment Order - ${mutatedData?.bookingConfirmation?.job?.jobName}`}
      >
        <div className="flex gap-x-2 pb-1 border-b w-full justify-between">
          <div>
            <ModalSubHeader
              save={handleSaveModal}
              close={close}
              customButton={
                <>
                  <Button
                    onClick={() =>
                      // generatePDF(appUrl + "/pdf/shipment-order/" + id + "/bl")
                      generatePDF("bl-print")
                    }
                    variant={"ghost"}
                    size={"sm"}
                    className="hover:bg-gray-200"
                  >
                    <IoMdPrint className="mr-2 h-4 w-4" />
                    Print BL
                  </Button>
                  <Button
                    onClick={() => generatePDF("si-print")}
                    variant={"ghost"}
                    size={"sm"}
                    className="hover:bg-gray-200"
                  >
                    <IoMdPrint className="mr-2 h-4 w-4" />
                    Print SI
                  </Button>
                  <Button
                    onClick={() => generatePDF("sa-print")}
                    variant={"ghost"}
                    size={"sm"}
                    className="hover:bg-gray-200"
                  >
                    <IoMdPrint className="mr-2 h-4 w-4" />
                    Print SA
                  </Button>
                  <Button
                    onClick={close}
                    variant={"ghost"}
                    size={"sm"}
                    className="hover:bg-gray-200"
                  >
                    <IoMdPrint className="mr-2 h-4 w-4" />
                    Print SJ
                  </Button>
                  <Button
                    disabled={!mutatedData.releaseStatus}
                    onClick={() => generatePDF("tlx-print")}
                    variant={"ghost"}
                    size={"sm"}
                    className="hover:bg-gray-200"
                  >
                    <IoMdPrint className="mr-2 h-4 w-4" />
                    Print TLX
                  </Button>
                  <Button
                    onClick={close}
                    variant={"ghost"}
                    size={"sm"}
                    className="hover:bg-gray-200"
                  >
                    <MdClose className="mr-2 h-4 w-4" />
                    Close Job
                  </Button>
                  <Button
                    onClick={close}
                    variant={"ghost"}
                    size={"sm"}
                    className="hover:bg-gray-200"
                  >
                    <CheckIcon className="mr-2 h-4 w-4" />
                    Approval Credit
                  </Button>
                </>
              }
            />
          </div>

          <Button
            onClick={close}
            variant={"ghost"}
            size={"sm"}
            className="hover:bg-gray-200"
          >
            <FileIcon className="mr-2 h-4 w-4" />
            Update As New Sub Order
          </Button>
        </div>
        <div className="flex gap-x-2 pb-1 border-b w-full justify-end items-center">
          <Button
            onClick={close}
            variant={"ghost"}
            size={"sm"}
            className="hover:bg-gray-200"
          >
            <FaAnglesLeft className="mr-2 h-4 w-4" />
            First
          </Button>
          <Button
            onClick={close}
            variant={"ghost"}
            size={"sm"}
            className="hover:bg-gray-200"
          >
            <FaAngleLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          <Input
            id="int-name"
            className="w-12 text-xs h-6"
            value={mutatedData?.id}
            onChange={(e) =>
              setMutatedData({ ...mutatedData, id: e.target.value })
            }
          />
          <Button
            onClick={close}
            variant={"ghost"}
            size={"sm"}
            className="hover:bg-gray-200"
          >
            <FaAngleRight className="mr-2 h-4 w-4" />
            Next
          </Button>
          <Button
            onClick={close}
            variant={"ghost"}
            size={"sm"}
            className="hover:bg-gray-200"
          >
            <FaAnglesRight className="mr-2 h-4 w-4" />
            Last
          </Button>
        </div>

        <div className="grid gap-y-2 w-10/12">
          <TitleContainer title="Shipment Order">
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              <div className="grid gap-y-2 row-span-2">
                <div className="grid grid-cols-4 gap-x-2">
                  <Label htmlFor="shipmentOrderNumber">
                    Shipment Order Number
                  </Label>
                  <Input
                    id="shipmentOrderNumber"
                    className="col-span-3"
                    value={mutatedData?.shipmentOrderNumber}
                    disabled
                  />
                </div>
                <div className="grid grid-cols-4 gap-x-2">
                  <Label htmlFor="int-name">Total sub Shipment order</Label>
                  <Input
                    id="int-name"
                    className="col-span-3"
                    value={mutatedData?.totalSub}
                    disabled
                  />
                </div>
                <div className="grid grid-cols-4 gap-x-2">
                  <Label
                    htmlFor="int-name"
                    mandatory
                    tooltip="input 000.000.000.000 if no data"
                  >
                    Ref. Sl From Shipper
                  </Label>
                  <Input
                    id="int-name"
                    className="col-span-3"
                    value={mutatedData?.refShipper}
                    onChange={(e) =>
                      setMutatedData({
                        ...mutatedData,
                        refShipper: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Label htmlFor="date-si-from-shipper" mandatory>
                    Date SI From Shipper
                  </Label>
                  <div className="relative col-span-3">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "justify-start text-left font-normal w-full"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {mutatedData?.dateShipper ? (
                            format(mutatedData?.dateShipper, "yyyy-MM-dd")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={new Date(mutatedData?.dateShipper || "")}
                          onSelect={(date: Date | undefined) => {
                            if (date) {
                              setMutatedData({
                                ...mutatedData,
                                dateShipper: format(date, "yyyy-MM-dd"),
                              });
                            }
                          }}
                          initialFocus
                          disabled={(date) =>
                            date >
                            new Date(
                              mutatedData?.bookingConfirmation?.bookingDate ||
                                ""
                            )
                          }
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Label htmlFor="goods-received-at-origin" mandatory>
                    Goods Received at Origin
                  </Label>
                  <div className="relative col-span-3">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "justify-start text-left font-normal w-full"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {mutatedData?.dateReceivedOrigin ? (
                            format(
                              mutatedData?.dateReceivedOrigin,
                              "yyyy-MM-dd"
                            )
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={
                            new Date(mutatedData?.dateReceivedOrigin || "")
                          }
                          onSelect={(date: Date | undefined) => {
                            if (date) {
                              setMutatedData({
                                ...mutatedData,
                                dateReceivedOrigin: format(date, "yyyy-MM-dd"),
                              });
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Label htmlFor="booking-confirmation-no">
                    Booking Confirmation No.
                  </Label>
                  <div className="flex items-center space-x-0.5 col-span-3">
                    <Input
                      id="booking-confirmation-no"
                      value={mutatedData?.bookingConfirmation?.bookingNumber}
                      disabled
                    />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Label htmlFor="principle-by" mandatory>
                    Principle By
                  </Label>
                  <Select
                    value={mutatedData?.bookingConfirmation?.principle?.id}
                    onValueChange={(value) =>
                      setMutatedData({
                        ...mutatedData,
                        bookingConfirmation: {
                          ...mutatedData?.bookingConfirmation,
                          principle:
                            principlesData.find(
                              (principle: DataPrinciples) =>
                                principle.id === value
                            ) || undefined,
                        } as DataBookingConfirmation,
                      })
                    }
                  >
                    <SelectTrigger id="principle-by" className="col-span-3">
                      <SelectValue placeholder="Select Principle" />
                    </SelectTrigger>
                    <SelectContent>
                      {principlesData.map(
                        (principle: DataPrinciples, index: number) => {
                          return (
                            <SelectItem key={index} value={principle?.id || ""}>
                              {principle?.name || ""}
                            </SelectItem>
                          );
                        }
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-x-2">
                <TitleContainer mandatory title="Load Status">
                  <RadioGroup
                    className="col-span-3 grid gap-y-3"
                    value={mutatedData?.loadStatus}
                    onValueChange={(e) =>
                      setMutatedData({
                        ...mutatedData,
                        loadStatus: e as LoadStatus,
                      })
                    }
                  >
                    {Object.entries(LoadStatus).map(([key, label]) => (
                      <div key={key} className="flex items-center space-x-0.5">
                        <RadioGroupItem value={label} id={key} />
                        <Label htmlFor={key}>{label}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </TitleContainer>
                <div className="col-span-2">
                  <TitleContainer mandatory title="Type of Service">
                    <RadioGroup
                      className="col-span-3 grid grid-rows-3 gap-x-4 gap-y-3"
                      value={mutatedData?.typeOfService}
                      onValueChange={(e) =>
                        setMutatedData({
                          ...mutatedData,
                          typeOfService: e as TypeOfService,
                        })
                      }
                    >
                      {Object.entries(TypeOfService).map(([key, label]) => (
                        <div
                          key={key}
                          className="flex items-center space-x-0.5"
                        >
                          <RadioGroupItem value={label} id={key} />
                          <Label htmlFor={key}>{label}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </TitleContainer>
                </div>
                <TitleContainer mandatory title="Container Status">
                  <RadioGroup
                    className="col-span-3 grid gap-y-3"
                    value={mutatedData?.containerStatus}
                    onValueChange={(e) =>
                      setMutatedData({
                        ...mutatedData,
                        containerStatus: e as ContainerStatus,
                      })
                    }
                  >
                    {Object.entries(ContainerStatus).map(([key, label]) => (
                      <div key={key} className="flex items-center space-x-0.5">
                        <RadioGroupItem value={label} id={key} />
                        <Label htmlFor={key}>{label}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </TitleContainer>
              </div>

              <div className="grid grid-cols-8 gap-x-2">
                <div className="col-start-2 col-span-7">
                  <TitleContainer mandatory title="Job Type">
                    <RadioGroup
                      className="flex gap-x-4 gap-y-3"
                      value={mutatedData?.jobType}
                      onValueChange={(e) =>
                        setMutatedData({
                          ...mutatedData,
                          jobType: e as JobType,
                        })
                      }
                    >
                      {Object.entries(JobType).map(([key, label]) => (
                        <div
                          key={key}
                          className="flex items-center space-x-0.5"
                        >
                          <RadioGroupItem value={label} id={key} />
                          <Label htmlFor={key}>{label}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </TitleContainer>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-x-4">
              <TitleContainer title="Shipment Status">
                <div className="flex gap-x-4">
                  <div className="flex items-center space-x-0.5">
                    <Checkbox
                      id="freehand"
                      checked={
                        mutatedData?.bookingConfirmation?.shipmentStatus ==
                        "Freehand"
                      }
                      disabled
                    />
                    <label
                      htmlFor="freehand"
                      className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Freehand
                    </label>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <Checkbox
                      id="nominate"
                      checked={
                        mutatedData?.bookingConfirmation?.shipmentStatus ==
                        "Nominate"
                      }
                      disabled
                    />
                    <label
                      htmlFor="nominate"
                      className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Nominate
                    </label>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <Checkbox
                      id="corporate"
                      checked={
                        mutatedData?.bookingConfirmation?.shipmentStatus ==
                        "Corporate"
                      }
                      disabled
                    />
                    <label
                      htmlFor="corporate"
                      className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Corporate
                    </label>
                  </div>
                </div>
              </TitleContainer>
              <TitleContainer title="Marketing Section">
                <div className="col-span-3 flex gap-2">
                  <Input
                    id="continent_code"
                    className="w-16"
                    value={
                      mutatedData?.bookingConfirmation?.marketingUser?.code
                    }
                    disabled
                  />
                  <Button variant={"outline"} disabled>
                    :
                  </Button>
                  <Input
                    id="continent_name"
                    className="flex-1"
                    value={
                      mutatedData?.bookingConfirmation?.marketingUser
                        ? mutatedData?.bookingConfirmation?.marketingUser?.name
                        : ""
                    }
                    disabled
                  />
                </div>
              </TitleContainer>
              <TitleContainer mandatory title="Job Category">
                <RadioGroup
                  className="flex gap-x-4 gap-y-3"
                  value={mutatedData?.jobCategory}
                  onValueChange={(e) =>
                    setMutatedData({
                      ...mutatedData,
                      jobCategory: e as JobCategory,
                    })
                  }
                >
                  {Object.entries(JobCategory).map(([key, label]) => (
                    <div key={key} className="flex items-center space-x-0.5">
                      <RadioGroupItem value={label} id={key} />
                      <Label htmlFor={key}>{label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </TitleContainer>
            </div>

            <Tabs defaultValue="vessel" className="border">
              <TabsList>
                <TabsTrigger value="vessel">
                  <Label mandatory className="cursor-pointer">
                    Vessel
                  </Label>
                </TabsTrigger>
                <TabsTrigger value="container">Container</TabsTrigger>
                <TabsTrigger value="freight">
                  <Label mandatory className="cursor-pointer">
                    Freight
                  </Label>
                </TabsTrigger>
                <TabsTrigger value="transporter">
                  <Label
                    mandatory={
                      mutatedData?.bookingConfirmation?.job?.jobName
                        .split(" ")?.[0]
                        ?.toLowerCase() === "ppjk"
                    }
                    className="cursor-pointer"
                  >
                    Transporter
                  </Label>
                </TabsTrigger>
                <TabsTrigger value="description">
                  <Label mandatory className="cursor-pointer">
                    Description
                  </Label>
                </TabsTrigger>
              </TabsList>
              <TabsContent value="vessel">
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-x-4">
                    <section className="grid gap-y-2">
                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <label className="text-sm font-medium">
                          Port of Loading
                        </label>
                        <div className="flex col-span-3 items-center gap-x-2">
                          <Input
                            className="w-20"
                            value={mutatedData?.portLoading?.code}
                            disabled
                          />
                          <ModalTable
                            title="List Port"
                            trigger={":"}
                            open={portOfLoadingModal}
                            columnDefs={portColumn}
                            rowData={portsData}
                            loading={portsPagination.loading}
                            dataOnly
                            onOpenChange={setPortOfLoadingModal}
                            setRowSelection={setPortOfLoading}
                            limit={portsPagination.limit}
                            setLimit={portsPagination.setLimit}
                            currentPage={portsPagination.currentPage}
                            totalData={portsPagination.totalData}
                            totalPages={portsPagination.totalPages}
                            setPage={portsPagination.setPage}
                            addCustomPagination={(data) => {
                              portsSetCustomPagination({
                                ...portsCustomPagination,
                                ...data,
                              });
                            }}
                          />
                          <Input
                            className="flex-1"
                            value={mutatedData?.portLoading?.portName}
                            disabled
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <label htmlFor="name" className="text-sm font-medium">
                          Port of Discharge
                        </label>
                        <div className="flex col-span-3 items-center gap-x-2">
                          <Input
                            id="code"
                            className="w-20"
                            value={mutatedData?.portDischarge?.code}
                            disabled
                          />
                          <ModalTable
                            title="List Port"
                            trigger={":"}
                            open={portOfDischargeModal}
                            columnDefs={portColumn}
                            rowData={portsData}
                            loading={portsPagination.loading}
                            dataOnly
                            onOpenChange={setPortOfDischargeModal}
                            setRowSelection={setPortOfDischarge}
                            limit={portsPagination.limit}
                            setLimit={portsPagination.setLimit}
                            currentPage={portsPagination.currentPage}
                            totalData={portsPagination.totalData}
                            totalPages={portsPagination.totalPages}
                            setPage={portsPagination.setPage}
                            addCustomPagination={(data) => {
                              portsSetCustomPagination({
                                ...portsCustomPagination,
                                ...data,
                              });
                            }}
                          />
                          <Input
                            id="name"
                            className="flex-1"
                            value={mutatedData?.portDischarge?.portName}
                            disabled
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <label htmlFor="name" className="text-sm font-medium">
                          ETD
                        </label>
                        <div className="relative col-span-3">
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "justify-start text-left font-normal w-full",
                                  !mutatedData?.bookingConfirmation
                                    ?.bookingConfirmationDetail
                                    ?.estimateTimeDelivery &&
                                    "text-muted-foreground"
                                )}
                                disabled
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {mutatedData?.bookingConfirmation
                                  ?.bookingConfirmationDetail
                                  ?.estimateTimeDelivery ? (
                                  format(
                                    mutatedData?.bookingConfirmation
                                      ?.bookingConfirmationDetail
                                      ?.estimateTimeDelivery,
                                    "yyyy-MM-dd"
                                  )
                                ) : (
                                  <span>Pick a date</span>
                                )}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={
                                  new Date(
                                    mutatedData?.bookingConfirmation
                                      ?.bookingConfirmationDetail
                                      ?.estimateTimeDelivery || ""
                                  )
                                }
                                initialFocus
                                disabled
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <Label
                          mandatory
                          htmlFor="name"
                          className="text-sm font-medium"
                        >
                          ATD (Actual )
                        </Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "justify-start text-left font-normal col-span-3",
                                !mutatedData?.actualTimeDelivery &&
                                  "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {mutatedData?.actualTimeDelivery ? (
                                format(
                                  mutatedData?.actualTimeDelivery,
                                  "yyyy-MM-dd"
                                )
                              ) : (
                                <span>Pick a date</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={
                                new Date(mutatedData?.actualTimeDelivery || "")
                              }
                              onSelect={(date: Date | undefined) => {
                                console.log(mutatedData.issueDate);
                                if (date) {
                                  setMutatedData({
                                    ...mutatedData,
                                    actualTimeDelivery: format(
                                      date,
                                      "yyyy-MM-dd"
                                    ),
                                    issueDate:
                                      !mutatedData.issueDate ||
                                      mutatedData.issueDate ==
                                        mutatedData.actualTimeDelivery
                                        ? format(date, "yyyy-MM-dd")
                                        : mutatedData.issueDate,
                                  });
                                }
                              }}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </section>

                    <section className="grid gap-y-2">
                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <label htmlFor="name" className="text-sm font-medium">
                          Place of Receipt
                        </label>
                        <div className="flex col-span-3 items-center gap-x-2">
                          <Input
                            id="code"
                            className="w-20"
                            value={mutatedData?.receipt?.internationalCode}
                            disabled
                          />
                          <ModalTable
                            title="List City"
                            trigger={":"}
                            open={placeOfReceiptModal}
                            columnDefs={cityColumn}
                            loading={citiesPagination.loading}
                            dataOnly
                            onOpenChange={setPlaceOfReceiptModal}
                            rowData={citiesData}
                            setRowSelection={setPlaceOfReceipt}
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
                            id="name"
                            className="flex-1"
                            value={
                              mutatedData?.receipt
                                ? mutatedData?.receipt?.name
                                : ""
                            }
                            disabled
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <label className="text-sm font-medium">
                          Place of Delivery
                        </label>
                        <div className="flex col-span-3 items-center gap-x-2">
                          <Input
                            className="w-20"
                            value={mutatedData?.delivery?.internationalCode}
                            disabled
                          />
                          <ModalTable
                            title="List City"
                            trigger={":"}
                            open={placeOfDeliveryModal}
                            columnDefs={cityColumn}
                            loading={citiesPagination.loading}
                            dataOnly
                            onOpenChange={setPlaceOfDeliveryModal}
                            rowData={citiesData}
                            setRowSelection={setPlaceOfDelivery}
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
                            className="flex-1"
                            value={
                              mutatedData?.delivery
                                ? mutatedData?.delivery?.name
                                : ""
                            }
                            disabled
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <label htmlFor="name" className="text-sm font-medium">
                          ETA
                        </label>
                        <div className="relative col-span-3">
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "justify-start text-left font-normal w-full",
                                  !mutatedData?.bookingConfirmation
                                    ?.bookingConfirmationDetail
                                    ?.estimateTimeArrival &&
                                    "text-muted-foreground"
                                )}
                                disabled
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {mutatedData?.bookingConfirmation
                                  ?.bookingConfirmationDetail
                                  ?.estimateTimeArrival ? (
                                  format(
                                    mutatedData?.bookingConfirmation
                                      ?.bookingConfirmationDetail
                                      ?.estimateTimeArrival,
                                    "yyyy-MM-dd"
                                  )
                                ) : (
                                  <span>Pick a date</span>
                                )}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={
                                  new Date(
                                    mutatedData?.bookingConfirmation
                                      ?.bookingConfirmationDetail
                                      ?.estimateTimeArrival || ""
                                  )
                                }
                                initialFocus
                                disabled
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <Label
                          htmlFor="name"
                          className="text-sm font-medium"
                          mandatory
                        >
                          ATA ( Actual )
                        </Label>

                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "justify-start text-left font-normal col-span-3",
                                !mutatedData?.actualTimeArrival &&
                                  "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {mutatedData?.actualTimeArrival ? (
                                format(
                                  mutatedData?.actualTimeArrival,
                                  "yyyy-MM-dd"
                                )
                              ) : (
                                <span>Pick a date</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={
                                new Date(mutatedData?.actualTimeArrival || "")
                              }
                              onSelect={(date: Date | undefined) => {
                                if (date) {
                                  setMutatedData({
                                    ...mutatedData,
                                    actualTimeArrival: format(
                                      date,
                                      "yyyy-MM-dd"
                                    ),
                                  });
                                }
                              }}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </section>
                  </div>

                  <div>
                    <Button variant={"link"} onClick={addVessel}>
                      <Label
                        mandatory={
                          !mutatedData.shipmentVesselDetail?.some(
                            (vessel) => vessel.vesselType === VesselType.FEEDER
                          )
                        }
                        className="text-xs cursor-pointer"
                      >
                        Add New Vessel
                      </Label>
                    </Button>
                    <table className="w-full">
                      <thead>
                        <tr>
                          <th className="py-1 border px-2">NO</th>
                          <th className="py-1 border px-2">Vessel</th>
                          <th className="py-1 border px-2">Type</th>
                          <th className="py-1 border px-2">Voyage</th>
                          <th className="py-1 border px-2">ETD</th>
                          <th className="py-1 border px-2">City</th>
                          <th className="py-1 border px-2">Option</th>
                        </tr>
                      </thead>

                      <tbody>
                        {mutatedData?.shipmentVesselDetail &&
                          mutatedData.shipmentVesselDetail.map(
                            (
                              shipmentVessel: ShipmentVesselDetail,
                              index: number
                            ) => {
                              return (
                                <tr key={index}>
                                  <td className="py-1 border px-2">
                                    {index + 1}
                                  </td>
                                  <td className="py-1 border px-2">
                                    <div className="flex items-center gap-x-2">
                                      <Input
                                        disabled
                                        value={
                                          mutatedData.shipmentVesselDetail?.[
                                            index
                                          ].vessel?.vesselName || ""
                                        }
                                      />
                                      <ModalTable
                                        title="List Vessel"
                                        trigger={":"}
                                        open={vesselModal}
                                        columnDefs={vesselColumn}
                                        loading={false}
                                        dataOnly
                                        onOpenChange={setVesselModal}
                                        rowData={vesselsData}
                                        setRowSelection={(row) =>
                                          setVessel(index, row)
                                        }
                                        disabled={!shipmentVessel.editable}
                                        limit={vesselsPagination.limit}
                                        setLimit={vesselsPagination.setLimit}
                                        currentPage={
                                          vesselsPagination.currentPage
                                        }
                                        totalData={vesselsPagination.totalData}
                                        totalPages={
                                          vesselsPagination.totalPages
                                        }
                                        setPage={vesselsPagination.setPage}
                                        addCustomPagination={(data) => {
                                          vesselsSetCustomPagination({
                                            ...vesselsCustomPagination,
                                            ...data,
                                          });
                                        }}
                                      />
                                    </div>
                                  </td>
                                  <td className="py-1 border px-2">
                                    <Select
                                      disabled={!shipmentVessel.editable}
                                      value={shipmentVessel.vesselType}
                                      onValueChange={(value: VesselType) =>
                                        editVesselData(
                                          index,
                                          "vesselType",
                                          value
                                        )
                                      }
                                    >
                                      <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Type" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {Object.entries(VesselType).map(
                                          ([key, label]) => (
                                            <SelectItem key={key} value={label}>
                                              {label}
                                            </SelectItem>
                                          )
                                        )}
                                      </SelectContent>
                                    </Select>
                                  </td>
                                  <td className="py-1 border px-2">
                                    <Input
                                      disabled={!shipmentVessel.editable}
                                      value={shipmentVessel?.voyage || ""}
                                      onChange={(e) =>
                                        editVesselData(
                                          index,
                                          "voyage",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </td>
                                  <td className="py-1 border px-2">
                                    <Popover>
                                      <PopoverTrigger asChild>
                                        <Button
                                          variant={"outline"}
                                          className={cn(
                                            "justify-start text-left font-normal col-span-3",
                                            !shipmentVessel?.estimateTimeDelivery &&
                                              "text-muted-foreground"
                                          )}
                                          disabled={!shipmentVessel?.editable}
                                        >
                                          <CalendarIcon className="mr-2 h-4 w-4" />
                                          {shipmentVessel?.estimateTimeDelivery ? (
                                            format(
                                              shipmentVessel?.estimateTimeDelivery,
                                              "yyyy-MM-dd"
                                            )
                                          ) : (
                                            <span>Pick a date</span>
                                          )}
                                        </Button>
                                      </PopoverTrigger>
                                      <PopoverContent
                                        className="w-auto p-0"
                                        align="start"
                                      >
                                        <Calendar
                                          mode="single"
                                          selected={
                                            new Date(
                                              shipmentVessel?.estimateTimeDelivery ||
                                                ""
                                            )
                                          }
                                          onSelect={(
                                            date: Date | undefined
                                          ) => {
                                            if (date) {
                                              editVesselData(
                                                index,
                                                "estimateTimeDelivery",
                                                format(date, "yyyy-MM-dd")
                                              );
                                            }
                                          }}
                                          initialFocus
                                        />
                                      </PopoverContent>
                                    </Popover>
                                  </td>
                                  <td className="py-1 border px-2">
                                    <div className="flex col-span-3 items-center gap-x-2">
                                      <Input
                                        disabled
                                        className="w-20"
                                        value={
                                          shipmentVessel?.city
                                            ?.internationalCode
                                        }
                                      />
                                      <ModalTable
                                        title="List City"
                                        trigger={":"}
                                        open={cityVesselModal}
                                        columnDefs={cityColumn}
                                        loading={citiesPagination.loading}
                                        dataOnly
                                        onOpenChange={setCityVesselModal}
                                        rowData={citiesData}
                                        setRowSelection={(row) =>
                                          setCityVessel(index, row)
                                        }
                                        disabled={!shipmentVessel?.editable}
                                        limit={citiesPagination.limit}
                                        setLimit={citiesPagination.setLimit}
                                        currentPage={
                                          citiesPagination.currentPage
                                        }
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
                                        disabled
                                        className="flex-1"
                                        value={
                                          shipmentVessel?.city
                                            ? shipmentVessel?.city?.name
                                            : ""
                                        }
                                      />
                                    </div>
                                  </td>
                                  <td className="py-1 border px-2 flex justify-center">
                                    {shipmentVessel.editable && (
                                      <Button
                                        variant={"link"}
                                        className="text-xs"
                                        onClick={() =>
                                          editVesselData(
                                            index,
                                            "editable",
                                            false
                                          )
                                        }
                                      >
                                        Save
                                      </Button>
                                    )}
                                    <Button
                                      variant={"link"}
                                      className="text-xs"
                                      onClick={() => removeVesselData(index)}
                                    >
                                      Delete
                                    </Button>
                                  </td>
                                </tr>
                              );
                            }
                          )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="container">
                <div className="p-4 space-y-4">
                  <TitleContainer title="Total Container">
                    <div className="flex gap-x-4">
                      <div className="flex gap-x-2">
                        <p>20'</p>
                        <Input
                          disabled
                          className="w-20"
                          value={containerSmall}
                        />
                      </div>
                      <div className="flex gap-x-2">
                        <p>40'</p>
                        <Input
                          disabled
                          className="w-20"
                          value={containerMedium}
                        />
                      </div>
                      <div className="flex gap-x-2">
                        <p>45'</p>
                        <Input
                          disabled
                          className="w-20"
                          value={containerLarge}
                        />
                      </div>
                      <div className="flex gap-x-2">
                        <p>All</p>
                        <Input
                          disabled
                          className="w-20"
                          value={
                            containerSmall + containerMedium + containerLarge
                          }
                        />
                      </div>
                    </div>
                  </TitleContainer>

                  <Table
                    columnDefs={containerShipmentOrderColumn}
                    loading={false}
                    dataOnly
                    rowData={mutatedData?.shipmentContainerDetail}
                  />

                  <div className="bg-green-100 p-2 pr-12 space-y-2">
                    <div className="flex gap-x-2 justify-between">
                      <div>
                        <Label>Size</Label>
                        <Select
                          value={inputShipmentContainer.containerSize?.toString()}
                          onValueChange={(value: string) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              containerSize: parseInt(value),
                            })
                          }
                        >
                          <SelectTrigger className="bg-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(ContainerSize).map(
                              ([key, label]) => (
                                <SelectItem key={key} value={label.toString()}>
                                  {label}
                                </SelectItem>
                              )
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Type</Label>
                        <Select
                          value={inputShipmentContainer.containerType}
                          onValueChange={(value: ContainerType) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              containerType: value,
                            })
                          }
                        >
                          <SelectTrigger className="bg-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(ContainerType).map(
                              ([key, label]) => (
                                <SelectItem key={key} value={label}>
                                  {label}
                                </SelectItem>
                              )
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="containerNo">Container No</Label>
                        <Input
                          id="containerNo"
                          className="w-20 bg-white"
                          value={inputShipmentContainer?.containerNumber}
                          onChange={(e) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              containerNumber: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="sealNo">Seal No</Label>
                        <Input
                          id="sealNo"
                          className="w-20 bg-white"
                          value={inputShipmentContainer.sealNumber}
                          onChange={(e) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              sealNumber: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="grossWeight">Gross Weight</Label>
                        <Input
                          id="grossWeight"
                          className="w-20 bg-white"
                          value={inputShipmentContainer.grossWeight}
                          onChange={(e) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              grossWeight: parseFloat(e.target.value),
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="netWeight">Net Weight</Label>
                        <Input
                          id="netWeight"
                          className="w-20 bg-white"
                          value={inputShipmentContainer.netWeight}
                          onChange={(e) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              netWeight: parseFloat(e.target.value),
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="cbm">CBM</Label>
                        <Input
                          id="cbm"
                          className="w-20 bg-white"
                          value={inputShipmentContainer.cbmValue}
                          onChange={(e) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              cbmValue: parseFloat(e.target.value),
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="flex gap-x-2 justify-between">
                      <div>
                        <Label htmlFor="commodity">Commodity</Label>
                        <Textarea
                          id="commodity"
                          className="h-24 bg-white"
                          value={inputShipmentContainer.commodity}
                          onChange={(e) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              commodity: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="noPieces">No of Pieces</Label>
                        <Input
                          id="noPieces"
                          className="w-20 bg-white"
                          value={inputShipmentContainer.numberOfPieces}
                          onChange={(e) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              numberOfPieces: parseInt(e.target.value),
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label>Packaging</Label>
                        <Select
                          value={inputShipmentContainer.packagingType}
                          onValueChange={(value: PackageType) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              packagingType: value,
                            })
                          }
                        >
                          <SelectTrigger className="bg-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(PackageType).map(([key, label]) => (
                              <SelectItem key={key} value={label}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Part Of</Label>
                        <Select
                          value={inputShipmentContainer.partOf}
                          onValueChange={(value) =>
                            setInputShipmentContainer({
                              ...inputShipmentContainer,
                              partOf: value,
                            })
                          }
                        >
                          <SelectTrigger className="bg-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="No">No</SelectItem>
                            <SelectItem value="Yes">Yes</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex gap-x-2 items-center">
                        <Button
                          className="bg-green-500 hover:bg-green-600"
                          onClick={addShipmentContainer}
                        >
                          Submit
                        </Button>
                        <Button
                          className="bg-green-500 hover:bg-green-600"
                          onClick={() =>
                            setInputShipmentContainer({
                              ...DataShipmentContainerDetail.getInstance(),
                            })
                          }
                        >
                          Cancel
                        </Button>
                      </div>
                      <div className="flex items-center">
                        <a href="#">Upload</a>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="freight">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 p-2">
                  <TitleContainer mandatory title="Status per OB/L">
                    <RadioGroup
                      className="grid gap-y-3"
                      value={mutatedData?.freightStatusOBL}
                      onValueChange={(e) =>
                        setMutatedData({
                          ...mutatedData,
                          freightStatusOBL: e,
                        })
                      }
                    >
                      <div className="flex items-center space-x-0.5">
                        <RadioGroupItem value="Prepaid" id="prepaidObl" />
                        <Label htmlFor="prepaidObl">Prepaid</Label>
                      </div>
                      <div className="flex items-center space-x-0.5">
                        <RadioGroupItem value="Collect" id="collectObl" />
                        <Label htmlFor="collectObl">Collect</Label>
                      </div>
                    </RadioGroup>

                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                      <Label mandatory className="text-sm font-medium">
                        Freight Collect at
                      </Label>
                      <div className="flex col-span-3 items-center gap-x-2">
                        <Input
                          disabled
                          className="w-20"
                          value={mutatedData?.freightOBLCollect?.code}
                        />
                        <ModalTable
                          title="List Port"
                          trigger={":"}
                          open={freightCollectModal}
                          columnDefs={portColumn}
                          loading={false}
                          dataOnly
                          onOpenChange={setFreightCollectModal}
                          rowData={portsData}
                          setRowSelection={setFreightCollect}
                          limit={portsPagination.limit}
                          setLimit={portsPagination.setLimit}
                          currentPage={portsPagination.currentPage}
                          totalData={portsPagination.totalData}
                          totalPages={portsPagination.totalPages}
                          setPage={portsPagination.setPage}
                          addCustomPagination={(data) => {
                            portsSetCustomPagination({
                              ...portsCustomPagination,
                              ...data,
                            });
                          }}
                        />
                        <Input
                          disabled
                          className="flex-1"
                          value={mutatedData?.freightOBLCollect?.portName}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                      <Label mandatory className="text-sm font-medium">
                        Payable By
                      </Label>
                      <div className="flex col-span-3 items-center gap-x-2">
                        <Input
                          disabled
                          className="w-20"
                          value={mutatedData?.payableOBLBy?.id}
                        />
                        <ModalTable
                          title="List Contact"
                          trigger={":"}
                          open={payableOblModal}
                          columnDefs={contactColumn}
                          loading={false}
                          dataOnly
                          onOpenChange={(open) => {
                            contactsPagination.getList({
                              limit: contactsPagination.limit,
                              page: contactsPagination.page,
                              searchByContactType: "agent,shipper,consginee",
                            });
                            setPayableOblModal(open);
                          }}
                          rowData={contactsData}
                          setRowSelection={setPayableObl}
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
                        <Input
                          disabled
                          className="flex-1"
                          value={
                            mutatedData?.payableOBLBy
                              ? mutatedData?.payableOBLBy?.name
                              : ""
                          }
                        />
                      </div>
                    </div>
                  </TitleContainer>

                  <TitleContainer title="Freight HB/L">
                    <RadioGroup
                      className="grid gap-y-3"
                      value={mutatedData?.freightStatusHBL}
                      onValueChange={(e) =>
                        setMutatedData({
                          ...mutatedData,
                          freightStatusHBL: e,
                        })
                      }
                    >
                      <div className="flex items-center space-x-0.5">
                        <RadioGroupItem value="Prepaid" id="prepaidObl" />
                        <Label htmlFor="prepaidObl">Prepaid</Label>
                      </div>
                      <div className="flex items-center space-x-0.5">
                        <RadioGroupItem value="Collect" id="collectObl" />
                        <Label htmlFor="collectObl">Collect</Label>
                      </div>
                    </RadioGroup>

                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                      <label htmlFor="name" className="text-sm font-medium">
                        Freight Collect at
                      </label>
                      <div className="flex col-span-3 items-center gap-x-2">
                        <Input
                          disabled
                          className="w-20"
                          value={mutatedData?.freightHBLCollect?.code}
                        />
                        <ModalTable
                          title="List Port"
                          trigger={":"}
                          open={freightCollectHblModal}
                          columnDefs={portColumn}
                          loading={false}
                          dataOnly
                          onOpenChange={setFreightCollectHblModal}
                          rowData={portsData}
                          setRowSelection={setFreightCollectHbl}
                          limit={portsPagination.limit}
                          setLimit={portsPagination.setLimit}
                          currentPage={portsPagination.currentPage}
                          totalData={portsPagination.totalData}
                          totalPages={portsPagination.totalPages}
                          setPage={portsPagination.setPage}
                          addCustomPagination={(data) => {
                            portsSetCustomPagination({
                              ...portsCustomPagination,
                              ...data,
                            });
                          }}
                        />
                        <Input
                          disabled
                          className="flex-1"
                          value={mutatedData?.freightHBLCollect?.portName}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center mb-4">
                      <label htmlFor="name" className="text-sm font-medium">
                        Payable By
                      </label>
                      <div className="flex col-span-3 items-center gap-x-2">
                        <Input
                          disabled
                          className="w-20"
                          value={mutatedData?.payableHBLBy?.id}
                        />
                        <ModalTable
                          title="List Contact"
                          trigger={":"}
                          open={payableHblModal}
                          columnDefs={contactColumn}
                          loading={false}
                          dataOnly
                          onOpenChange={(open) => {
                            contactsPagination.getList({
                              limit: contactsPagination.limit,
                              page: contactsPagination.page,
                              searchByContactType: "trucking",
                            });
                            setPayableHblModal(open);
                          }}
                          rowData={contactsData}
                          setRowSelection={setPayableHbl}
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

                        <Input
                          disabled
                          className="flex-1"
                          value={
                            mutatedData?.payableHBLBy
                              ? mutatedData?.payableHBLBy?.name
                              : ""
                          }
                        />
                      </div>
                    </div>
                  </TitleContainer>

                  <div className="grid grid-cols-4 gap-x-2 p-2 border">
                    <Label>Currency</Label>
                    <Select
                      value={mutatedData?.currency}
                      onValueChange={(value) =>
                        setMutatedData({ ...mutatedData, currency: value })
                      }
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="IDR">IDR</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-4 gap-4 items-start">
                    <label
                      htmlFor="handlingInfo"
                      className="text-sm font-medium"
                    >
                      Handling Information :
                    </label>
                    <Textarea
                      id="handlingInfo"
                      className="col-span-3 h-24"
                      value={mutatedData?.handlingInformation}
                      onChange={(e) =>
                        setMutatedData({
                          ...mutatedData,
                          handlingInformation: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="transporter">
                <div className="grid grid-cols-3 gap-x-4 gap-y-2 p-2">
                  <div className="flex flex-col justify-between">
                    <div className="grid gap-2">
                      <Label mandatory>Type</Label>
                      <Select
                        value={inputShipmentTransporter.type}
                        onValueChange={(value: string) =>
                          setInputShipmentTransporter({
                            ...inputShipmentTransporter,
                            type: value,
                          })
                        }
                      >
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Please Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(TypeTransporter).map(
                            ([key, label]) => (
                              <SelectItem key={key} value={label}>
                                {label}
                              </SelectItem>
                            )
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label mandatory htmlFor="quantityTransporter">
                        Quantity
                      </Label>

                      <NumericFormat
                        id="quantityTransporter"
                        value={inputShipmentTransporter.quantity}
                        customInput={Input}
                        className="col-span-3"
                        thousandSeparator
                        onValueChange={(values: any, sourceInfo) => {
                          setInputShipmentTransporter({
                            ...inputShipmentTransporter,
                            quantity: values.value,
                          });
                        }}
                      />
                    </div>

                    <div className="flex justify-center gap-x-4">
                      <Button
                        size={"sm"}
                        className="bg-green-500 hover:bg-green-600"
                        onClick={addShipmentTransporter}
                      >
                        Submit
                      </Button>
                      <Button
                        size={"sm"}
                        className="bg-green-500 hover:bg-green-600"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4 items-start">
                    <label
                      htmlFor="transporterRemark"
                      className="text-sm font-medium"
                    >
                      Remarks
                    </label>
                    <Textarea
                      id="transporterRemark"
                      className="col-span-3 h-24"
                      value={inputShipmentTransporter.remarks}
                      onChange={(e) =>
                        setInputShipmentTransporter({
                          ...inputShipmentTransporter,
                          remarks: e.target.value,
                        })
                      }
                    />
                  </div>

                  <Table
                    loading={false}
                    columnDefs={transporterColumn}
                    dataOnly
                    rowData={mutatedData?.shipmentTransporterDetail}
                  />
                </div>
              </TabsContent>
              <TabsContent value="description">
                <div className="p-2">
                  <Button
                    size={"sm"}
                    className="bg-green-500 hover:bg-green-600 mb-2"
                    onClick={addDescription}
                  >
                    Add New Description
                  </Button>
                  <Table
                    loading={false}
                    columnDefs={shipmentDescriptionColumn}
                    dataOnly
                    rowData={mutatedData?.shipmentDescriptionDetail}
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="grid grid-cols-4 gap-x-2">
              <Label mandatory htmlFor="int-name">
                Ocean/Mst. B/L Nr.
              </Label>
              <Input
                id="int-name"
                className="col-span-3"
                value={mutatedData?.oceanBLNumber}
                onChange={(e) =>
                  setMutatedData({
                    ...mutatedData,
                    oceanBLNumber: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-4 gap-x-2">
              <Label htmlFor="volumeBL">Volume Shipment</Label>
              <div className="col-span-3 grid grid-cols-7 gap-x-2">
                <Input
                  id="volumeBL"
                  className="col-span-3"
                  value={mutatedData?.volumeBL}
                  disabled
                />
                <Label htmlFor="volumeInvoice">(CBM/Jumlah Container)</Label>
                <div className="col-span-3 flex gap-x-4 items-center">
                  <NumericFormat
                    id="volumeInvoice"
                    value={mutatedData?.volumeInvoice}
                    customInput={Input}
                    disabled
                    className="w-full"
                  />
                  <p className="whitespace-nowrap">X {volumeType}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center mb-4">
              <Label
                mandatory={[
                  "PPJK Sea Export",
                  "PPJK Sea Import",
                  "Air Export",
                  "Air Import",
                  "Sea Export",
                  "Sea Import",
                ].includes(
                  mutatedData?.bookingConfirmation?.job?.jobName || ""
                )}
                className="text-sm font-medium"
              >
                SSLine Name
              </Label>
              <div className="flex col-span-3 items-center gap-x-2">
                <Input
                  disabled
                  className="w-20"
                  value={
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.carrier?.id
                  }
                />
                <ModalTable
                  title="List SSLine"
                  trigger={":"}
                  open={ssLineModal}
                  columnDefs={contactColumn}
                  loading={false}
                  dataOnly
                  onOpenChange={(open) => {
                    contactsPagination.getList({
                      limit: contactsPagination.limit,
                      page: contactsPagination.page,
                      searchByContactType: "SSLine",
                    });
                    setSsLineModal(open);
                  }}
                  rowData={contactsData}
                  setRowSelection={setSsline}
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
                <Input
                  disabled
                  className="flex-1"
                  value={
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.carrier
                      ? mutatedData?.bookingConfirmation
                          ?.bookingConfirmationDetail?.carrier?.name
                      : ""
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center mb-4">
              <Label
                mandatory={[
                  "PPJK Sea Export",
                  "PPJK Sea Import",
                  "Air Export",
                  "Air Import",
                ].includes(
                  mutatedData?.bookingConfirmation?.job?.jobName || ""
                )}
                className="text-sm font-medium"
              >
                EMKL Name
              </Label>
              <div className="flex col-span-3 items-center gap-x-2">
                <Input
                  disabled
                  className="w-20"
                  value={
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.emkl?.id
                  }
                />
                <ModalTable
                  title="List EMKL"
                  trigger={":"}
                  open={emklModal}
                  columnDefs={contactColumn}
                  loading={false}
                  dataOnly
                  onOpenChange={(open) => {
                    contactsPagination.getList({
                      limit: contactsPagination.limit,
                      page: contactsPagination.page,
                      searchByContactType: "emkl",
                    });
                    setemklModal(open);
                  }}
                  rowData={contactsData}
                  setRowSelection={setEmkl}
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
                <Input
                  disabled
                  className="flex-1"
                  value={
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.emkl
                      ? mutatedData?.bookingConfirmation
                          ?.bookingConfirmationDetail?.emkl?.name
                      : ""
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center mb-4">
              <Label
                mandatory={[
                  "PPJK Sea Export",
                  "PPJK Sea Import",
                  "Air Export",
                  "Air Import",
                ].includes(
                  mutatedData?.bookingConfirmation?.job?.jobName || ""
                )}
                className="text-sm font-medium"
              >
                Depo Name
              </Label>
              <div className="flex col-span-3 items-center gap-x-2">
                <Input
                  disabled
                  className="w-20"
                  value={
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.depo?.id
                  }
                />
                <ModalTable
                  title="List Depo"
                  trigger={":"}
                  open={depoModal}
                  columnDefs={contactColumn}
                  loading={false}
                  dataOnly
                  onOpenChange={(open) => {
                    contactsPagination.getList({
                      limit: contactsPagination.limit,
                      page: contactsPagination.page,
                      searchByContactType: "depo",
                    });
                    setdepoModal(open);
                  }}
                  rowData={contactsData}
                  setRowSelection={setDepo}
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
                <Input
                  disabled
                  className="flex-1"
                  value={
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.depo
                      ? mutatedData?.bookingConfirmation
                          ?.bookingConfirmationDetail?.depo?.name
                      : ""
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 items-center mb-4">
              <Label
                mandatory={[
                  "PPJK Sea Export",
                  "PPJK Sea Import",
                  "Air Export",
                  "Air Import",
                ].includes(
                  mutatedData?.bookingConfirmation?.job?.jobName || ""
                )}
                htmlFor="name"
                className="text-sm font-medium"
              >
                Transporter Name
              </Label>
              <div className="flex col-span-3 items-center gap-x-2">
                <Input
                  disabled
                  className="w-20"
                  value={
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.transporter?.id
                  }
                />
                <ModalTable
                  title="List Transporter"
                  trigger={":"}
                  open={transporterModal}
                  columnDefs={contactColumn}
                  loading={false}
                  dataOnly
                  onOpenChange={(open) => {
                    contactsPagination.getList({
                      limit: contactsPagination.limit,
                      page: contactsPagination.page,
                      searchByContactType: "trucking",
                    });
                    settransporterModal(open);
                  }}
                  rowData={contactsData}
                  setRowSelection={setTransporter}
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
                <Input
                  disabled
                  className="flex-1"
                  value={
                    mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.transporter
                      ? mutatedData?.bookingConfirmation
                          ?.bookingConfirmationDetail?.transporter?.name
                      : ""
                  }
                />
              </div>
            </div>
          </TitleContainer>

          <TitleContainer title="Shipping Instruction">
            <section className="grid grid-cols-12 gap-x-2 gap-y-4">
              <div className="row-span-3 col-span-9 grid gap-y-2">
                <div className="grid grid-cols-4 gap-x-2">
                  <Label htmlFor="shippingRef">Reference</Label>
                  <Input
                    id="shippingRef"
                    disabled
                    className="col-span-3"
                    value={
                      mutatedData?.shipmentInstructionDetail
                        ?.shippingInstructionRef
                    }
                  />
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Label htmlFor="date-si-from-shipper" mandatory>
                    Shipping Instruction Date
                  </Label>
                  <div className="relative col-span-3">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "justify-start text-left font-normal w-full"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {mutatedData?.shipmentInstructionDetail?.attention ? (
                            format(
                              mutatedData?.shipmentInstructionDetail?.attention,
                              "yyyy-MM-dd"
                            )
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={
                            new Date(
                              mutatedData?.shipmentInstructionDetail
                                ?.attention || ""
                            )
                          }
                          onSelect={(date: Date | undefined) => {
                            if (date) {
                              setMutatedData({
                                ...mutatedData,
                                shipmentInstructionDetail: {
                                  ...mutatedData?.shipmentInstructionDetail,
                                  attention: format(date, "yyyy-MM-dd"),
                                },
                              });
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <Tabs defaultValue="shipper" className="border w-3/4">
                  <TabsList>
                    <TabsTrigger value="shipper">Shipper</TabsTrigger>
                    <TabsTrigger value="consignee">Consignee</TabsTrigger>
                    <TabsTrigger value="nparty">N' Party</TabsTrigger>
                  </TabsList>
                  <TabsContent value="shipper">
                    <div className="p-4 space-y-4">
                      <div className="grid grid-cols-4 gap-4 items-center">
                        <label className="text-sm font-medium">Name</label>
                        <div className="flex col-span-3 items-center gap-x-2">
                          <Input
                            disabled
                            className="w-20"
                            value={
                              mutatedData?.shipmentInstructionDetail?.shipper
                                ?.id
                            }
                          />
                          <ModalTable
                            title="List Shipper"
                            trigger={":"}
                            open={shipperInstructionModal}
                            columnDefs={contactColumn}
                            loading={false}
                            dataOnly
                            onOpenChange={(open) => {
                              contactsPagination.getList({
                                limit: contactsPagination.limit,
                                page: contactsPagination.page,
                                searchByContactType: "Shipper",
                              });
                              setShipperInstructionModal(open);
                            }}
                            rowData={contactsData}
                            setRowSelection={setShipperInstruction}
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
                          <Input
                            disabled
                            className="flex-1"
                            value={
                              mutatedData?.shipmentInstructionDetail?.shipper
                                ? mutatedData?.shipmentInstructionDetail
                                    ?.shipper?.name
                                : ""
                            }
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 items-start">
                        <label className="text-sm font-medium">Address</label>
                        <Textarea
                          disabled
                          className="col-span-3 h-24"
                          value={
                            mutatedData?.shipmentInstructionDetail
                              ?.shipperAddress
                          }
                        />
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="consignee">
                    <div className="p-4">
                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <label className="text-sm font-medium">Name</label>
                        <div className="flex col-span-3 items-center gap-x-2">
                          <Input
                            disabled
                            className="w-20"
                            value={
                              mutatedData?.shipmentInstructionDetail?.consignee
                                ?.id
                            }
                          />
                          <ModalTable
                            title="List Consignee"
                            trigger={":"}
                            open={consigneeInstructionModal}
                            columnDefs={contactColumn}
                            loading={false}
                            dataOnly
                            onOpenChange={(open) => {
                              contactsPagination.getList({
                                limit: contactsPagination.limit,
                                page: contactsPagination.page,
                                searchByContactType: "Consignee",
                              });
                              setConsigneeInstructionModal(open);
                            }}
                            rowData={contactsData}
                            setRowSelection={setConsigneeInstruction}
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
                          <Input
                            disabled
                            className="flex-1"
                            value={
                              mutatedData?.shipmentInstructionDetail?.consignee
                                ? mutatedData?.shipmentInstructionDetail
                                    ?.consignee?.name
                                : ""
                            }
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 items-start">
                        <label className="text-sm font-medium">Address</label>
                        <Textarea
                          disabled
                          className="col-span-3 h-24"
                          value={
                            mutatedData?.shipmentInstructionDetail
                              ?.consigneeAddress
                          }
                        />
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="nparty">
                    <div className="p-4">
                      <div className="grid grid-cols-4 gap-4 items-center mb-4">
                        <label className="text-sm font-medium">Name</label>
                        <div className="flex col-span-3 items-center gap-x-2">
                          <Input
                            disabled
                            className="w-20"
                            value={
                              mutatedData?.shipmentInstructionDetail?.party?.id
                            }
                          />
                          <ModalTable
                            title="List N'Party"
                            trigger={":"}
                            open={partyInstructionModal}
                            columnDefs={contactColumn}
                            loading={false}
                            dataOnly
                            onOpenChange={(open) => {
                              contactsPagination.getList({
                                limit: contactsPagination.limit,
                                page: contactsPagination.page,
                              });
                              setPartyInstructionModal(open);
                            }}
                            rowData={contactsData}
                            setRowSelection={setPartyInstruction}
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
                          <Input
                            disabled
                            className="flex-1"
                            value={
                              mutatedData?.shipmentInstructionDetail?.party
                                ? mutatedData?.shipmentInstructionDetail?.party
                                    ?.name
                                : ""
                            }
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 items-start">
                        <label className="text-sm font-medium">Address</label>
                        <Textarea
                          disabled
                          className="col-span-3 h-24"
                          value={
                            mutatedData?.shipmentInstructionDetail?.partyAddress
                          }
                        />
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              <div className="col-span-3 border p-2 space-y-2">
                <div className="grid grid-cols-4 gap-x-2">
                  <Label>Updated</Label>
                  <Input
                    disabled
                    className="col-span-3"
                    value={
                      mutatedData?.shipmentInstructionDetail?.updateSICount
                    }
                  />
                </div>
                <div className="grid grid-cols-4 gap-x-2">
                  <Label>Last Updated</Label>
                  <Input
                    disabled
                    className="col-span-3"
                    value={mutatedData?.shipmentInstructionDetail?.lastUpdateSI}
                  />
                </div>
              </div>

              <div className="col-span-3 border p-2 space-y-2">
                <div className="grid grid-cols-4 gap-x-2">
                  <Label>Print</Label>
                  <Input
                    disabled
                    className="col-span-3"
                    value={mutatedData?.shipmentInstructionDetail?.printSICount}
                  />
                </div>
                <div className="grid grid-cols-4 gap-x-2">
                  <Label>Date Print</Label>
                  <Input
                    disabled
                    className="col-span-3"
                    value={mutatedData?.shipmentInstructionDetail?.printDateSI}
                  />
                </div>
              </div>
            </section>

            <div className="grid grid-cols-4 gap-4 items-start">
              <label
                htmlFor="specialInstruction"
                className="text-sm font-medium"
              >
                Special Instruction
              </label>
              <Textarea
                id="specialInstruction"
                className="col-span-3 h-24"
                value={
                  mutatedData?.shipmentInstructionDetail?.specialInstructionSI
                }
                onChange={(e) => {
                  setMutatedData({
                    ...mutatedData,
                    shipmentInstructionDetail: {
                      ...mutatedData?.shipmentInstructionDetail,
                      specialInstructionSI: e.target.value,
                    },
                  });
                }}
              />
            </div>
          </TitleContainer>

          <TitleContainer
            title="Bill Of Lading"
            mandatory={
              !!mutatedData.freightStatusHBL ||
              !!mutatedData.freightHBLCollect ||
              !!mutatedData.payableHBLBy
            }
          >
            <section className="grid grid-cols-12 gap-x-2">
              <div className="col-span-9 grid gap-y-2">
                <div className="grid grid-cols-4 gap-x-2">
                  <Label
                    htmlFor="blNumber"
                    mandatory={
                      !!mutatedData.freightStatusHBL ||
                      !!mutatedData.freightHBLCollect ||
                      !!mutatedData.payableHBLBy
                    }
                  >
                    BL Number
                  </Label>
                  <Input
                    id="blNumber"
                    className="col-span-3"
                    value={mutatedData?.blNumber || ""}
                    onChange={(e) =>
                      setMutatedData({
                        ...mutatedData,
                        blNumber: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Label
                    htmlFor="date-si-from-shipper"
                    mandatory={
                      !!mutatedData.freightStatusHBL ||
                      !!mutatedData.freightHBLCollect ||
                      !!mutatedData.payableHBLBy
                    }
                  >
                    Place Date Of Issue
                  </Label>
                  <div className="relative col-span-3">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "justify-start text-left font-normal w-full"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {mutatedData?.issueDate ? (
                            format(mutatedData?.issueDate, "yyyy-MM-dd")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={new Date(mutatedData?.issueDate || "")}
                          onSelect={(date: Date | undefined) => {
                            if (date) {
                              setMutatedData({
                                ...mutatedData,
                                issueDate: format(date, "yyyy-MM-dd"),
                              });
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Label
                    mandatory={
                      !!mutatedData.freightStatusHBL ||
                      !!mutatedData.freightHBLCollect ||
                      !!mutatedData.payableHBLBy
                    }
                  >
                    No Of B(s)/L
                  </Label>
                  <RadioGroup
                    className="flex gap-x-4 gap-y-3 col-span-3"
                    value={mutatedData?.printSetting}
                    onValueChange={(e: PrintSetting) =>
                      setMutatedData({
                        ...mutatedData,
                        printSetting: e,
                      })
                    }
                  >
                    {Object.entries(PrintSetting).map(([key, label]) => (
                      <div key={key} className="flex items-center space-x-0.5">
                        <RadioGroupItem value={label} id={key} />
                        <Label htmlFor={key}>{label}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Label
                    htmlFor="date-si-from-shipper"
                    mandatory={
                      !!mutatedData.freightStatusHBL ||
                      !!mutatedData.freightHBLCollect ||
                      !!mutatedData.payableHBLBy
                    }
                  >
                    BL Form
                  </Label>
                  <div className="flex col-span-3 items-center gap-x-2">
                    <Input
                      disabled
                      className="w-20"
                      value={mutatedData?.billOfLading?.fromCode}
                    />
                    <ModalTable
                      title="List BL"
                      trigger={":"}
                      open={blModal}
                      columnDefs={blColumn}
                      loading={false}
                      dataOnly
                      onOpenChange={setblModal}
                      rowData={billOfLadingData}
                      setRowSelection={setBillOfLading}
                      limit={billOfLadingPagination.limit}
                      setLimit={billOfLadingPagination.setLimit}
                      currentPage={billOfLadingPagination.currentPage}
                      totalData={billOfLadingPagination.totalData}
                      totalPages={billOfLadingPagination.totalPages}
                      setPage={billOfLadingPagination.setPage}
                      addCustomPagination={(data) => {
                        billOfLadingSetCustomPagination({
                          ...billOfLadingCustomPagination,
                          ...data,
                        });
                      }}
                    />
                    <Input
                      disabled
                      className="w-full"
                      value={mutatedData?.billOfLading?.fromName}
                    />
                  </div>
                </div>
              </div>
            </section>

            <Tabs defaultValue="agent" className="border w-3/4">
              <TabsList>
                <TabsTrigger value="agent">Agent</TabsTrigger>
                <TabsTrigger value="shipper">Shipper</TabsTrigger>
                <TabsTrigger value="consignee">Consignee</TabsTrigger>
                <TabsTrigger value="nparty">N' Party</TabsTrigger>
              </TabsList>
              <TabsContent value="agent">
                <div className="p-4">
                  <div className="grid grid-cols-4 gap-4 items-center mb-4">
                    <label className="text-sm font-medium">Name</label>
                    <div className="flex col-span-3 items-center gap-x-2">
                      <Input
                        disabled
                        className="w-20"
                        value={
                          mutatedData?.shipmentInstructionDetail?.agentId ||
                          mutatedData?.bookingConfirmation
                            ?.bookingConfirmationDetail?.agent?.id
                        }
                      />

                      <ModalTable
                        title="List Agent"
                        trigger={":"}
                        open={agentModal}
                        columnDefs={contactColumn}
                        loading={false}
                        dataOnly
                        onOpenChange={(open) => {
                          contactsPagination.getList({
                            limit: contactsPagination.limit,
                            page: contactsPagination.page,
                            searchByContactType: "Agent",
                          });
                          setagentModal(open);
                        }}
                        rowData={contactsData}
                        setRowSelection={setAgentBL}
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
                      <Input
                        disabled
                        className="flex-1"
                        value={
                          mutatedData?.shipmentInstructionDetail?.agent?.name ||
                          mutatedData?.bookingConfirmation
                            ?.bookingConfirmationDetail?.agent?.name ||
                          ""
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 items-start">
                    <label className="text-sm font-medium">Address</label>
                    <Textarea
                      disabled
                      className="col-span-3 h-24"
                      value={
                        mutatedData?.shipmentInstructionDetail?.agentAddress ||
                        mutatedData?.bookingConfirmation
                          ?.bookingConfirmationDetail?.agent
                          ?.contactAddress?.[0].address
                      }
                    />
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="shipper">
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-4 gap-4 items-center">
                    <label className="text-sm font-medium">Name</label>
                    <div className="flex col-span-3 items-center gap-x-2">
                      <Input
                        disabled
                        className="w-20"
                        value={
                          mutatedData?.blShipperId ||
                          mutatedData?.bookingConfirmation?.shipper?.id
                        }
                      />
                      <ModalTable
                        title="List Shipper"
                        trigger={":"}
                        open={shipperModal}
                        columnDefs={contactColumn}
                        loading={false}
                        dataOnly
                        onOpenChange={(open) => {
                          contactsPagination.getList({
                            limit: contactsPagination.limit,
                            page: contactsPagination.page,
                            searchByContactType: "shipper",
                          });
                          setshipperModal(open);
                        }}
                        rowData={contactsData}
                        setRowSelection={setShipperBL}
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
                      <Input
                        disabled
                        className="flex-1"
                        value={
                          mutatedData?.blShipper?.name ||
                          mutatedData?.bookingConfirmation?.shipper?.name
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 items-start">
                    <label className="text-sm font-medium">Address</label>
                    <Textarea
                      disabled
                      className="col-span-3 h-24"
                      value={
                        mutatedData?.blShipperAddress ||
                        mutatedData?.bookingConfirmation?.shipper
                          ?.contactAddress?.[0].address
                      }
                    />
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="consignee">
                <div className="p-4">
                  <div className="grid grid-cols-4 gap-4 items-center mb-4">
                    <label className="text-sm font-medium">Name</label>
                    <div className="flex col-span-3 items-center gap-x-2">
                      <Input
                        disabled
                        className="w-20"
                        value={
                          mutatedData?.blConsigneeId ||
                          mutatedData?.bookingConfirmation?.consignee?.id
                        }
                      />

                      <ModalTable
                        title="List Consignee"
                        trigger={":"}
                        open={consigneeModal}
                        columnDefs={contactColumn}
                        loading={false}
                        dataOnly
                        onOpenChange={(open) => {
                          contactsPagination.getList({
                            limit: contactsPagination.limit,
                            page: contactsPagination.page,
                            searchByContactType: "consignee",
                          });
                          setconsigneeModal(open);
                        }}
                        rowData={contactsData}
                        setRowSelection={setConsigneeBL}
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
                      <Input
                        disabled
                        className="flex-1"
                        value={
                          mutatedData?.blConsignee?.name ||
                          mutatedData?.bookingConfirmation?.consignee?.name
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 items-start">
                    <label className="text-sm font-medium">Address</label>
                    <Textarea
                      disabled
                      className="col-span-3 h-24"
                      value={
                        mutatedData?.blConsigneeAddress ||
                        mutatedData?.bookingConfirmation?.consignee
                          ?.contactAddress?.[0].address
                      }
                    />
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="nparty">
                <div className="p-4">
                  <div className="grid grid-cols-4 gap-4 items-center mb-4">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name
                    </label>
                    <div className="flex col-span-3 items-center gap-x-2">
                      <Input
                        disabled
                        className="w-20"
                        value={
                          mutatedData?.shipmentInstructionDetail?.partyId ||
                          mutatedData?.bookingConfirmation?.bookingParty?.id
                        }
                      />
                      <ModalTable
                        title="List N'Party"
                        trigger={":"}
                        open={partyInstructionModal}
                        columnDefs={contactColumn}
                        loading={false}
                        dataOnly
                        onOpenChange={(open) => {
                          contactsPagination.getList({
                            limit: contactsPagination.limit,
                            page: contactsPagination.page,
                            searchByContactType: "party",
                          });
                          setPartyInstructionModal(open);
                        }}
                        rowData={contactsData}
                        setRowSelection={setPartyInstruction}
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
                      <Input
                        disabled
                        className="flex-1"
                        value={
                          mutatedData?.shipmentInstructionDetail?.party?.name ||
                          mutatedData?.bookingConfirmation?.bookingParty?.name
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 items-start">
                    <label htmlFor="address" className="text-sm font-medium">
                      Address
                    </label>
                    <Textarea
                      disabled
                      className="col-span-3 h-24"
                      value={
                        mutatedData?.shipmentInstructionDetail?.partyAddress ||
                        mutatedData?.bookingConfirmation?.bookingParty
                          ?.contactAddress?.[0].address
                      }
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="grid grid-cols-4 gap-2">
              <Label
                mandatory={
                  !!mutatedData.freightStatusHBL ||
                  !!mutatedData.freightHBLCollect ||
                  !!mutatedData.payableHBLBy
                }
              >
                Shipment On Board
              </Label>
              <div className="relative col-span-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "justify-start text-left font-normal w-full"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {mutatedData?.shipmentOnBoard ? (
                        format(mutatedData?.shipmentOnBoard, "yyyy-MM-dd")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={new Date(mutatedData?.shipmentOnBoard || "")}
                      onSelect={(date: Date | undefined) => {
                        if (date) {
                          setMutatedData({
                            ...mutatedData,
                            shipmentOnBoard: format(date, "yyyy-MM-dd"),
                          });
                        }
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-x-2">
              <Label
                htmlFor="int-name"
                mandatory={
                  !!mutatedData.freightStatusHBL ||
                  !!mutatedData.freightHBLCollect ||
                  !!mutatedData.payableHBLBy
                }
              >
                Total Number Of Container (In Word)
              </Label>
              <Input
                id="int-name"
                className="col-span-3"
                value={mutatedData?.totalNumberContainer}
                onChange={(e) => {
                  const alphabeticValue = e.target.value.replace(
                    /[^a-zA-Z\s]/g,
                    ""
                  );
                  setMutatedData({
                    ...mutatedData,
                    totalNumberContainer: alphabeticValue,
                  });
                }}
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <Label
                mandatory={
                  !!mutatedData.freightStatusHBL ||
                  !!mutatedData.freightHBLCollect ||
                  !!mutatedData.payableHBLBy
                }
              >
                Cargo Insurance
              </Label>
              <RadioGroup
                className="flex gap-x-4 gap-y-3 col-span-3"
                value={mutatedData?.cargoInsurance}
                onValueChange={(e) =>
                  setMutatedData({
                    ...mutatedData,
                    cargoInsurance: e,
                  })
                }
              >
                <div className="flex items-center space-x-0.5">
                  <RadioGroupItem value="Not covered" id="notCovered" />
                  <Label htmlFor="notCovered">Not Covered</Label>
                </div>
                <div className="flex items-center space-x-0.5">
                  <RadioGroupItem value="Full coverage" id="covered" />
                  <Label htmlFor="covered">Covered</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="grid grid-cols-4 gap-x-2">
              <Label htmlFor="freightAmount">Freight Amount</Label>
              <Input
                id="freightAmount"
                className="col-span-3"
                value={mutatedData?.freightAmount}
                onChange={(e) =>
                  setMutatedData({
                    ...mutatedData,
                    freightAmount: e.target.value,
                  })
                }
              />
            </div>
            <div className="grid grid-cols-4 gap-x-2">
              <Label
                htmlFor="freightPayable"
                mandatory={
                  !!mutatedData.freightStatusHBL ||
                  !!mutatedData.freightHBLCollect ||
                  !!mutatedData.payableHBLBy
                }
              >
                Freight Payable At
              </Label>
              <Input
                id="freightPayable"
                disabled
                className="col-span-3"
                value={mutatedData?.freightHBLCollect?.portName}
                placeholder="Name of Port"
              />
            </div>
            <div className="grid grid-cols-4 gap-4 items-start">
              <Label htmlFor="description" className="text-sm font-medium">
                Description (Add Clause)
              </Label>
              <Textarea
                id="description"
                className="col-span-3 h-24"
                value={mutatedData?.description}
                onChange={(e) =>
                  setMutatedData({
                    ...mutatedData,
                    description: e.target.value,
                  })
                }
              />
            </div>
          </TitleContainer>

          <TitleContainer title="Telex Release">
            <div className="flex justify-between">
              <div className="flex gap-x-4">
                <TitleContainer title="Fullset" mandatory>
                  <RadioGroup
                    className="flex gap-x-4 gap-y-3 col-span-3"
                    value={mutatedData?.fullset}
                    onValueChange={(e) =>
                      setMutatedData({
                        ...mutatedData,
                        fullset: e,
                      })
                    }
                  >
                    <div className="flex items-center space-x-0.5">
                      <RadioGroupItem value="Original" id="original" />
                      <Label htmlFor="original">Original</Label>
                    </div>
                    <div className="flex items-center space-x-0.5">
                      <RadioGroupItem value="Copy" id="copy" />
                      <Label htmlFor="copy">Copy</Label>
                    </div>
                  </RadioGroup>
                </TitleContainer>
                <TitleContainer title="Release Status">
                  <RadioGroup
                    disabled={mutatedData?.fullset === "Original"}
                    className="flex gap-x-4 gap-y-3 col-span-3"
                    value={mutatedData?.releaseStatus}
                    onValueChange={(e) =>
                      setMutatedData({
                        ...mutatedData,
                        releaseStatus: e,
                      })
                    }
                  >
                    <div className="flex items-center space-x-0.5">
                      <RadioGroupItem
                        value="Telex Release"
                        id="originalReleaseStatus"
                      />
                      <Label htmlFor="originalReleaseStatus">
                        Telex Release
                      </Label>
                    </div>
                    <div className="flex items-center space-x-0.5">
                      <RadioGroupItem
                        value="Seawaybill"
                        id="copyReleaseStatus"
                      />
                      <Label htmlFor="copyReleaseStatus">Seawaybill</Label>
                    </div>
                  </RadioGroup>
                </TitleContainer>
              </div>
              <TitleContainer title="Print">
                <div className="grid grid-cols-4 gap-x-2">
                  <Label htmlFor="telexPrintCount">Print</Label>
                  <Input
                    id="telexPrintCount"
                    className="col-span-3"
                    value={mutatedData?.telexPrintCount}
                    onChange={(e) =>
                      setMutatedData({
                        ...mutatedData,
                        telexPrintCount: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="grid grid-cols-4 gap-x-2">
                  <Label htmlFor="telexPrintDate">Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="telexPrintDate"
                        variant={"outline"}
                        className={cn(
                          "justify-start text-left font-normal col-span-3"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {mutatedData?.telexPrintDate ? (
                          format(mutatedData?.telexPrintDate, "yyyy-MM-dd")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={new Date(mutatedData?.telexPrintDate || "")}
                        onSelect={(date: Date | undefined) => {
                          if (date) {
                            setMutatedData({
                              ...mutatedData,
                              telexPrintDate: format(date, "yyyy-MM-dd"),
                            });
                          }
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </TitleContainer>
            </div>
          </TitleContainer>

          <TitleContainer title="Shipment Advice">
            <div className="grid grid-cols-3 gap-4">
              <Label htmlFor="shipmentAdviceRef">Reference</Label>
              <Input
                id="shipmentAdviceRef"
                className="col-span-2"
                value={mutatedData?.shipmentAdviceRef}
                onChange={(e) => {
                  setMutatedData({
                    ...mutatedData,
                    shipmentAdviceRef: e.target.value,
                  });
                }}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Label htmlFor="print-to-agent">Print to Agent</Label>
              <div className="col-span-2 flex items-center gap-x-2">
                <NumericFormat
                  id="print-to-agent"
                  value={mutatedData?.printAgentCount}
                  customInput={Input}
                  thousandSeparator
                  onValueChange={(values: any, sourceInfo) => {
                    setMutatedData({
                      ...mutatedData,
                      printAgentCount: values.value,
                    });
                  }}
                />
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "justify-start text-left font-normal w-full"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {mutatedData?.printAgentDate ? (
                        format(mutatedData?.printAgentDate, "yyyy-MM-dd")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={new Date(mutatedData?.printAgentDate || "")}
                      onSelect={(date: Date | undefined) => {
                        if (date) {
                          setMutatedData({
                            ...mutatedData,
                            printAgentDate: format(date, "yyyy-MM-dd"),
                          });
                        }
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="print-to-delivery-agent">
                  Print to Delivery Agent
                </Label>
              </div>
              <div className="col-span-2 flex items-center gap-x-2">
                <NumericFormat
                  id="print-to-delivery-agent"
                  value={mutatedData?.printDeliveryCount}
                  customInput={Input}
                  className="col-span-3"
                  thousandSeparator
                  onValueChange={(values: any, sourceInfo) => {
                    setMutatedData({
                      ...mutatedData,
                      printDeliveryCount: values.value,
                    });
                  }}
                />
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "justify-start text-left font-normal w-full"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {mutatedData?.printDeliveryDate ? (
                        format(mutatedData?.printDeliveryDate, "yyyy-MM-dd")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={new Date(mutatedData?.printDeliveryDate || "")}
                      onSelect={(date: Date | undefined) => {
                        if (date) {
                          setMutatedData({
                            ...mutatedData,
                            printDeliveryDate: format(date, "yyyy-MM-dd"),
                          });
                        }
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                placeholder="Enter your remarks"
                value={mutatedData?.remarks}
                onChange={(e) => {
                  setMutatedData({
                    ...mutatedData,
                    remarks: e.target.value,
                  });
                }}
              />
            </div>
          </TitleContainer>

          <TitleContainer title="Tracking">
            <TitleContainer title="Shipment">
              <div className="grid grid-cols-4 gap-x-2">
                <Label>Shipment No</Label>
                <Input
                  disabled
                  className="col-span-3"
                  value={mutatedData?.shipmentOrderNumber}
                />
              </div>
            </TitleContainer>
            <TitleContainer title="Basic Information">
              <div className="grid grid-cols-2 gap-x-6">
                <section className="grid gap-y-2">
                  <div className="grid grid-cols-4 gap-x-2">
                    <Label>Place of Receipt</Label>
                    <Input
                      disabled
                      className="col-span-3"
                      value={
                        mutatedData?.receipt ? mutatedData?.receipt?.name : ""
                      }
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-x-2">
                    <Label>Port of Loading</Label>
                    <Input
                      disabled
                      className="col-span-3"
                      value={mutatedData?.portLoading?.portName}
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-x-2">
                    <Label>ETD</Label>
                    <Input
                      disabled
                      className="col-span-3"
                      value={format(
                        mutatedData?.bookingConfirmation
                          ?.bookingConfirmationDetail?.estimateTimeDelivery ||
                          new Date(),
                        "yyyy-MM-dd"
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-x-2">
                    <Label>HBL HAWB</Label>
                    <Input
                      disabled
                      className="col-span-3"
                      value={mutatedData?.blNumber}
                    />
                  </div>
                </section>
                <section className="grid gap-y-2">
                  <div className="grid grid-cols-4 gap-x-2">
                    <Label>Place of Delivery</Label>
                    <Input
                      disabled
                      className="col-span-3"
                      value={
                        mutatedData?.delivery ? mutatedData?.delivery?.name : ""
                      }
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-x-2">
                    <Label>Port of Discharge</Label>
                    <Input
                      disabled
                      className="col-span-3"
                      value={mutatedData?.portDischarge?.portName}
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-x-2">
                    <Label>ETA</Label>
                    <Input
                      disabled
                      className="col-span-3"
                      value={format(
                        mutatedData?.bookingConfirmation
                          ?.bookingConfirmationDetail?.estimateTimeArrival ||
                          new Date(),
                        "yyyy-MM-dd"
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-x-2">
                    <Label>MBL MAWB</Label>
                    <Input
                      disabled
                      className="col-span-3"
                      value={mutatedData?.oceanBLNumber}
                    />
                  </div>
                </section>
              </div>
            </TitleContainer>

            <TitleContainer title="Container Info">
              <Table
                loading={false}
                columnDefs={containerColumn}
                dataOnly
                rowData={mutatedData?.shipmentContainerInfo}
                setRowSelection={setInputShipmentContainerInfo}
              />
              <div className="flex gap-x-2">
                <Button
                  onClick={() => setcontainerInfoModal(true)}
                  size={"sm"}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Add
                </Button>
                <Button
                  size={"sm"}
                  onClick={() => setcontainerInfoModal(true)}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Edit
                </Button>
                <Button
                  size={"sm"}
                  onClick={() => setModalType("delete")}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Delete
                </Button>
              </div>
            </TitleContainer>
          </TitleContainer>
        </div>
      </TitleContainer>

      <Modal
        title="Container Info"
        open={containerInfoModal}
        close={() => setcontainerInfoModal(false)}
        contentClassName="min-w-[800px]"
        save={addShipmentContainerInfo}
      >
        <table>
          <tr>
            <td className="border p-2">Container No</td>
            <td className="border p-2" colSpan={2}>
              <div className="flex gap-x-2">
                <Input
                  disabled
                  value={inputShipmentContainerInfo?.containerNumber}
                />
                <ModalTable
                  title="List Container"
                  trigger={":"}
                  open={containerNumberModal}
                  columnDefs={containerShipmentOrderColumn}
                  loading={false}
                  dataOnly
                  onOpenChange={setcontainerNumberModal}
                  rowData={mutatedData?.shipmentContainerDetail}
                  setRowSelection={setContainerNumber}
                />
              </div>
            </td>
          </tr>
          <tr>
            <td className="border p-2">Seal No</td>
            <td className="border p-2" colSpan={2}>
              <Input disabled value={inputShipmentContainerInfo?.sealNumber} />
            </td>
          </tr>
          <tr>
            <td className="border p-2">Size / Type</td>
            <td className="border p-2" colSpan={2}>
              <Input disabled value={inputShipmentContainerInfo?.size} />
            </td>
          </tr>
          <tr>
            <td className="border p-2">Quantity</td>
            <td className="border p-2" colSpan={2}>
              <Input disabled value={inputShipmentContainerInfo?.quantity} />
            </td>
          </tr>
          <tr>
            <td className="border p-2">Status</td>
            <td className="border p-2" colSpan={2}>
              <div className="flex gap-x-2">
                <Select
                  value={inputShipmentContainerInfo?.containerStatus}
                  onValueChange={(value: string) =>
                    setInputShipmentContainerInfo({
                      ...inputShipmentContainerInfo,
                      containerStatus: value,
                    })
                  }
                >
                  <SelectTrigger id="principle-by" className="col-span-3">
                    <SelectValue placeholder="Stored" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(ContainerStatusInfo).map(([key, label]) => (
                      <SelectItem key={key} value={label}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "justify-start text-left font-normal w-full"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {inputShipmentContainerInfo?.containerDate ? (
                        format(
                          inputShipmentContainerInfo.containerDate,
                          "yyyy-MM-dd"
                        )
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={
                        new Date(
                          inputShipmentContainerInfo?.containerDate || ""
                        )
                      }
                      onSelect={(date: Date | undefined) => {
                        if (date) {
                          setInputShipmentContainerInfo({
                            ...inputShipmentContainerInfo,
                            containerDate: format(date, "yyyy-MM-dd"),
                          });
                        }
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </td>
          </tr>
          <tr>
            <td className="border p-2">Vessel</td>
            <td className="border p-2" colSpan={2}>
              <div className="flex gap-x-2">
                <Input
                  disabled
                  value={inputShipmentContainerInfo?.vessel?.vesselName}
                />
                <ModalTable
                  title="List Vessel"
                  trigger={":"}
                  open={vesselContainerInfoModal}
                  columnDefs={vesselColumn}
                  loading={false}
                  dataOnly
                  onOpenChange={setvesselContainerInfoModal}
                  rowData={vesselsData}
                  setRowSelection={setvesselContainerInfo}
                  limit={vesselsPagination.limit}
                  setLimit={vesselsPagination.setLimit}
                  currentPage={vesselsPagination.currentPage}
                  totalData={vesselsPagination.totalData}
                  totalPages={vesselsPagination.totalPages}
                  setPage={vesselsPagination.setPage}
                  addCustomPagination={(data) => {
                    vesselsSetCustomPagination({
                      ...vesselsCustomPagination,
                      ...data,
                    });
                  }}
                />
              </div>
            </td>
          </tr>
          <tr>
            <td rowSpan={2} className="border p-2">
              Location
            </td>
            <td className="border p-2">City</td>
            <td className="border p-2">
              <div className="flex gap-x-2">
                <Input
                  disabled
                  className="w-20"
                  value={inputShipmentContainerInfo?.city?.internationalCode}
                />
                <ModalTable
                  title="List City"
                  trigger={":"}
                  open={cityContainerInfoModal}
                  columnDefs={cityColumn}
                  loading={citiesPagination.loading}
                  dataOnly
                  onOpenChange={setcityContainerInfoModal}
                  rowData={citiesData}
                  setRowSelection={setcityContainerInfo}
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
                  disabled
                  value={
                    inputShipmentContainerInfo?.city
                      ? inputShipmentContainerInfo?.city?.name
                      : ""
                  }
                />
                <Input
                  disabled
                  value={
                    inputShipmentContainerInfo?.city?.country
                      ? inputShipmentContainerInfo?.city?.country?.name
                      : ""
                  }
                />
              </div>
            </td>
          </tr>
          <tr>
            <td className="border p-2">Airport / Port</td>
            <td className="border p-2">
              <div className="flex gap-x-2">
                <Input
                  disabled
                  className="w-20"
                  value={inputShipmentContainerInfo?.port?.code}
                />
                <ModalTable
                  title="List Airport / Port"
                  trigger={":"}
                  open={airportContainerInfoModal}
                  loading={airportsPagination.loading}
                  dataOnly
                  onOpenChange={setairportContainerInfoModal}
                  columnDefs={airportColumn}
                  rowData={portsData}
                  setRowSelection={setairportContainerInfo}
                  limit={airportsPagination.limit}
                  setLimit={airportsPagination.setLimit}
                  currentPage={airportsPagination.currentPage}
                  totalData={airportsPagination.totalData}
                  totalPages={airportsPagination.totalPages}
                  setPage={airportsPagination.setPage}
                  addCustomPagination={(data) => {
                    airportsSetCustomPagination({
                      ...airportsCustomPagination,
                      ...data,
                    });
                  }}
                />
                <Input
                  disabled
                  value={inputShipmentContainerInfo?.port?.portName}
                />
              </div>
            </td>
          </tr>
          <tr>
            <td className="border p-2">Description</td>
            <td className="border p-2" colSpan={2}>
              <Textarea
                id="remarks"
                value={inputShipmentContainerInfo?.description}
                onChange={(e) =>
                  setInputShipmentContainerInfo({
                    ...inputShipmentContainerInfo,
                    description: e.target.value,
                  })
                }
              />
            </td>
          </tr>
        </table>
      </Modal>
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
      <ModalConfirmation
        open={
          modalType === "delete" &&
          inputShipmentContainerInfo?.id != null &&
          "id" in inputShipmentContainerInfo
        }
        close={closeModal}
        save={handleDelete}
      />
      <Toaster />

      <div className="hidden print:block">
        <BL />
        <SI />
        <SA />
        <DO />
        <TLX />
      </div>
    </div>
  );
}
