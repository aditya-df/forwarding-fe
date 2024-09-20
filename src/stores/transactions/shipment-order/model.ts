import { BaseData } from "../../basemodel";
import { Data as DataContact } from "../../master/contacts/model";
import { Data as DataCity } from "../../master/cities/model";
import { Data as DataPort } from "../../master/ports/model";
import { Data as DataAirport } from "../../master/airports/model";
import { Data as DataVessel } from "../../master/vessels/model";
import { Data as DataBillOfLading } from "../../master/billOfLadings/model";
import { Data as DataEPL } from "../estimate-profit-loss/model";

import { Data as DataBookingConfirmation } from "../booking-confirmation/model";
import {
  ContainerStatus,
  JobCategory,
  JobType,
  LoadStatus,
  PrintSetting,
  TypeOfService,
  VesselType,
} from "./enum";

export class ShipmentVesselDetail {
  //singleton pattern
  private static _instance: ShipmentVesselDetail;

  editable: boolean;
  vessel: DataVessel;
  vesselId: number | null;
  vesselType: VesselType;
  voyage: string | null;
  estimateTimeDelivery: string | null;
  city: DataCity;
  cityId: number | null;

  private constructor(
    editable: boolean,
    vessel: DataVessel | {},
    vesselId: number | null,
    vesselType: VesselType | null,
    voyage: string | null,
    estimateTimeDelivery: string | null,
    city: DataCity | {},
    cityId: number | null
  ) {
    this.editable = editable;
    this.vessel = vessel as DataVessel;
    this.vesselId = vesselId;
    this.vesselType = vesselType as VesselType;
    this.voyage = voyage;
    this.estimateTimeDelivery = estimateTimeDelivery;
    this.city = city as DataCity;
    this.cityId = cityId;
  }

  public static getInstance({ vessel }: { vessel?: DataVessel }) {
    return (
      this._instance ||
      (this._instance = new this(
        true,
        vessel || {},
        null,
        null,
        null,
        null,
        {},
        null
      ))
    );
  }
}
export class DataShipmentContainerDetail {
  //singleton pattern
  private static _instance: DataShipmentContainerDetail;

  containerSize: number | undefined;
  containerType: string | undefined;
  containerNumber: string | undefined;
  sealNumber: string | undefined;
  grossWeight: number | undefined;
  netWeight: number | undefined;
  cbmValue: number | undefined;
  commodity: string | undefined;
  numberOfPieces: number | undefined;
  packagingType: string | undefined;
  partOf: string | undefined;

  private constructor(
    containerSize: number | undefined,
    containerType: string | undefined,
    containerNumber: string | undefined,
    sealNumber: string | undefined,
    grossWeight: number | undefined,
    netWeight: number | undefined,
    cbmValue: number | undefined,
    commodity: string | undefined,
    numberOfPieces: number | undefined,
    packagingType: string | undefined,
    partOf: string | undefined
  ) {
    this.containerSize = containerSize;
    this.containerType = containerType;
    this.containerNumber = containerNumber;
    this.sealNumber = sealNumber;
    this.grossWeight = grossWeight;
    this.netWeight = netWeight;
    this.cbmValue = cbmValue;
    this.commodity = commodity;
    this.numberOfPieces = numberOfPieces;
    this.packagingType = packagingType;
    this.partOf = partOf;
  }

  public static getInstance() {
    return (
      this._instance ||
      (this._instance = new this(
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined
      ))
    );
  }
}
export class DataShipmentTransporterDetail {
  //singleton pattern
  private static _instance: DataShipmentTransporterDetail;

  type: string | undefined;
  quantity: number | undefined;
  remarks: string | undefined;

  private constructor(
    type: string | undefined,
    quantity: number | undefined,
    remarks: string | undefined
  ) {
    this.type = type;
    this.quantity = quantity;
    this.remarks = remarks;
  }

  public static getInstance() {
    return (
      this._instance ||
      (this._instance = new this(undefined, undefined, undefined))
    );
  }
}

export class DataShipmentContainerInfo {
  //singleton pattern
  private static _instance: DataShipmentContainerInfo;

  id?: number | string | undefined;
  containerNumber: string | undefined;
  sealNumber: string | undefined;
  size: string | undefined;
  quantity: number | undefined;
  containerStatus: string | undefined;
  containerDate: string | undefined;
  vessel: DataVessel | undefined;
  vesselId: number | undefined;
  city: DataCity | undefined;
  cityId: number | undefined;
  port: DataPort | undefined;
  portId: number | undefined;
  airport: DataAirport | undefined;
  airportId: number | undefined;
  description: string | undefined;

  private constructor(
    containerNumber: string | undefined,
    sealNumber: string | undefined,
    size: string | undefined,
    quantity: number | undefined,
    containerStatus: string | undefined,
    containerDate: string | undefined,
    vesselId: number | undefined,
    cityId: number | undefined,
    portId: number | undefined,
    airportId: number | undefined,
    description: string | undefined
  ) {
    this.containerNumber = containerNumber;
    this.sealNumber = sealNumber;
    this.size = size;
    this.quantity = quantity;
    this.containerStatus = containerStatus;
    this.containerDate = containerDate;
    this.vesselId = vesselId;
    this.cityId = cityId;
    this.portId = portId;
    this.airportId = airportId;
    this.description = description;
  }

  public static getInstance() {
    return (
      this._instance ||
      (this._instance = new this(
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined
      ))
    );
  }
}
export class DataShipmentDescriptionDetail {
  //singleton pattern
  private static _instance: DataShipmentDescriptionDetail;

  markNumber: string | undefined;
  typePackage: string | undefined;
  descriptionGoods: string | undefined;
  grossWeight: string | undefined;
  measurement: string | undefined;

  private constructor(
    markNumber: string | undefined,
    typePackage: string | undefined,
    descriptionGoods: string | undefined,
    grossWeight: string | undefined,
    measurement: string | undefined
  ) {
    this.markNumber = markNumber;
    this.typePackage = typePackage;
    this.descriptionGoods = descriptionGoods;
    this.grossWeight = grossWeight;
    this.measurement = measurement;
  }

  public static getInstance() {
    return (
      this._instance ||
      (this._instance = new this(
        undefined,
        undefined,
        undefined,
        undefined,
        undefined
      ))
    );
  }
}

export class Data extends BaseData {
  bookingConfirmation?: DataBookingConfirmation;
  shipmentOrderNumber!: string;
  totalSub?: string;
  refShipper?: string;
  dateShipper?: string;
  dateReceivedOrigin?: string;
  loadStatus?: LoadStatus;
  typeOfService?: TypeOfService;
  containerStatus?: ContainerStatus;
  shipmentStatus?: string;
  jobType?: JobType;
  jobCategory?: JobCategory;
  orderBLNumber?: string;
  volumeBL?: string;
  volumeInvoice?: any;
  actualTimeDelivery?: string;
  actualTimeArrival?: string;

  freightStatusOBL?: string;
  freightOBLCollectId?: string;
  freightOBLCollect?: DataPort;
  payableOBLById?: number;
  payableOBLBy?: DataContact;

  freightStatusHBL?: string;
  // perlu dibenerin
  freightHBLCollectId?: string;
  freightHBLCollect?: DataPort;
  payableHBLById?: number;
  payableHBLBy?: DataContact;
  currency?: string;
  handlingInformation?: string;

  blNumber?: string;
  issueDate?: string;
  printSetting?: PrintSetting;
  billOfLading?: DataBillOfLading;
  billOfLadingId?: number;
  oceanBLNumber?: string;

  printDraft?: number;
  printFixed?: number;

  shipmentOnBoard?: string;

  totalNumberContainer?: string;
  cargoInsurance?: string;
  freightAmount?: string;
  freightPayable?: string;
  description?: string;

  agentAddress?: null;
  shipperAddress?: null;
  consigneeAddress?: null;
  partyAddress?: null;
  partyName?: null;

  shipmentAdviceRef?: string;
  printAgentCount?: number;
  printAgentDate?: string;
  printDeliveryCount?: number;
  printDeliveryDate?: string;
  remarks?: string;

  fullset?: string;
  releaseStatus?: string;
  telexPrintCount?: number;
  telexPrintDate?: string;

  firstTimeUpdate?: boolean;
  shipmentOrderStatus?: string;
  shipper?: DataContact | undefined;
  consignee?: DataContact | undefined;
  party?: DataContact | undefined;

  shipmentVesselDetail?: ShipmentVesselDetail[];
  portDischarge?: DataPort;
  portDischargeId?: string;

  portLoading?: DataPort;
  portLoadingId?: string;

  receipt?: DataCity;
  receiptId?: string;

  delivery?: DataCity;
  deliveryId?: string;
  estimateProfitloss?: DataEPL;

  blShipper?: DataContact | undefined;
  blShipperId?: number;
  blShipperAddress?: string;
  blConsignee?: DataContact | undefined;
  blConsigneeId?: number;
  blConsigneeAddress?: string;
  blNotifyParty?: DataContact | undefined;
  blNotifyPartyId?: number;
  blNotifyPartyAddress?: string;

  shipmentInstructionDetail!: {
    shippingInstructionRef: string;
    attention: string;
    updateSICount: number;
    lastUpdateSI: string;
    printSICount: number;
    printDateSI: string;
    printSISetting: PrintSetting;
    specialInstructionSI: string;
    freightOBLSI: string;
    agent: DataContact | undefined;
    agentId: number;
    agentAddress: string;
    shipper: DataContact | undefined;
    shipperId: number;
    shipperAddress: string;
    consignee: DataContact | undefined;
    consigneeId: number;
    consigneeAddress: string;
    party: DataContact | undefined;
    partyId: number;
    partyAddress: string;
    partyName: string;
  };

  shipmentContainerDetail?: DataShipmentContainerDetail[];
  shipmentTransporterDetail?: DataShipmentTransporterDetail[];
  shipmentContainerInfo?: DataShipmentContainerInfo[];
  shipmentDescriptionDetail?: DataShipmentDescriptionDetail[];
}
