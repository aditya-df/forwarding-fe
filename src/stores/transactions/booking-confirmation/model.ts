import { BaseData } from "../../basemodel";
import { Data as DataJob } from "../../master/jobs/model";
import { Data as DataContact } from "../../master/contacts/model";
import { Data as DataPrinciple } from "../../master/principles/model";
import { Data as DataUser } from "../../master/users/model";
import { Data as DataAccount } from "../../master/accounts/model";
import { Data as DataCity } from "../../master/cities/model";
import { Data as DataPort } from "../../master/ports/model";
import { Data as DataAirport } from "../../master/airports/model";
import { Data as DataAirline } from "../../master/airlines/model";
import { Data as DataVessel } from "../../master/vessels/model";
import { Data as DataShipmentOrder } from "../shipment-order/model";

export enum TransactionType {
  COST = "COST",
  INCOME = "INCOME",
}
export enum KursType {
  USD = "USD",
  IDR = "IDR",
}
export enum ContainerType {
  GP = "GP - GENERAL PURPOSE",
  HC = "HC - HIGH CUBE",
  RF = "RF - REFER",
  FR = "FR - FLAT RACK",
  OT = "OT - OPEN TOP",
  GOH = "GOH - GARMENT OF HANGER",
  ISO = "ISO - ISOTANK",
  NOR = "NOR - NON OPERATING REFERER",
}
export enum PackageType {
  "GPL - General Packaging" = "GPL - General Packaging",
  "ALU - ALUMINIUM PLT(S)" = "ALU - ALUMINIUM PLT(S)",
  "BAG - BAG(S)" = "BAG - BAG(S)",
  "BLE - BALE(S)" = "BLE - BALE(S)",
  "BOX - BOX(ES)" = "BOX - BOX(ES)",
  "CS - CASE(S)" = "CS - CASE(S)",
  "CARTON(S)" = "CARTON(S)",
  "EA - EACH" = "EA - EACH",
  "LCL - CBM" = "LCL - CBM",
  "PAL - PAL(S)" = "PAL - PAL(S)",
  "PCS - PIECE(S)" = "PCS - PIECE(S)",
  "PKG - PACKAGE(S)" = "PKG - PACKAGE(S)",
  "PLT - PALLET(S)" = "PLT - PALLET(S)",
  "PLY - PLYWOOD(S)" = "PLY - PLYWOOD(S)",
  "ROL - ROLL(S)" = "ROL - ROLL(S)",
  "SET - SET" = "SET - SET",
  "UNIT (S)" = "UNIT (S)",
  "WOODEN CRATE(S)" = "WOODEN CRATE(S)",
}
export enum CustomerType {
  CUSTOMER = "Customer",
  AGENT = "Agent",
  SHIPPER = "Shipper",
  CONSIGNEE = "Consignee",
  EMKL = "EMKL",
  SSLINE = "SSLine",
  DISCOUNT = "Discount",
  DEPO = "Depo",
}
export class EstimatedProfitLossItem {
  id?: string;
  account?: DataAccount;
  accountId?: string;
  customerType!: string;
  customer?: DataContact;
  customerId?: string;
  transactionType!: TransactionType;
  description!: string;
  kursType!: KursType;
  originalUSD!: number;
  originalIDR!: number;
  costToCost!: boolean;
  convertedIDR!: number;
  convertedUSD!: number;
  quantity!: number;
  perUnitCost!: number;
  totalAmount!: number;
  isDeleted!: boolean;
}

export class Data extends BaseData {
  approvalStatus!: string;
  bookingDate!: string;
  job!: DataJob | undefined;
  customer!: DataContact;
  customerAddress!: string;
  customerPic!: string;
  customerEmail!: string;
  customerPhone!: string;
  principle!: DataPrinciple | undefined;
  bookingParty!: DataContact;
  consignee!: DataContact;
  shipper!: DataContact;
  shipperAddress?: string;
  bookingPartyAddress?: string;
  consigneeAddress?: string;
  marketing!: DataUser | { name: string } | undefined;
  marketingUser!: DataUser | undefined;
  shipmentStatus!: string;
  bookingConfirmationDetail!: {
    receipt: DataCity;
    delivery: DataCity;
    portLoading: DataPort;
    portDischarge: DataPort;
    airportDeparture: DataAirport;
    airportDestination: DataAirport;
    finalDestination: string;
    vessel: DataVessel;
    airline: DataAirline;
    transporter: DataContact;
    agent: DataContact;
    emkl: DataContact;
    depo: DataContact;
    carrier: DataContact;
    estimateTimeDelivery: string;
    estimateTimeArrival: string;
    lengthValue: number;
    widthValue: number;
    heightValue: number;
    cbmValue: number;
    kgsValue: number;
    collieValue: number;
    serviceType: string;
    freight: string;
    volumeType: string;
    stuffingDate: string;
    stuffingPlace: string;
    stuffingNote: string;
    containerType: ContainerType | string;
    creditTerm: string;
    detailRemark: string;
    voyageNo: string;
    flightNo: string;
  };
  bookingConfirmationCargo!: {
    marksNumber: string;
    cargoDescription: string;
    numberOfPackage: string;
    packagingType: PackageType | string;
    grossWeight: number;
    volume: number;
    chargable: string;
    specialInstruction: string;
  };
  bookingConfirmationProfitloss!: {
    id?: number;
    kursRate: number;
    marginRatioProfit: number;
    marginRatioCost: number;
    totalIDR: number;
    totalUSD: number;
    buyingRate: number | string;
    sellingRate: number | string;
    totalIncomeIDR: number;
    totalIncomeUSD: number;
    totalCostIDR: number;
    totalCostUSD: number;
    incomeCost: EstimatedProfitLossItem[];
  };

  bookingStatus?: string;
  approvalData?: string;
  reference?: string;
  refShipper?: string;
  bookingNumber?: string;

  shipmentOrder?: DataShipmentOrder;

  approvalList?: [
    {
      id: number;
      approvalDate: Date;
      approvalStatus: string;
      approvalRemark: string;
      positionTitle: string;
      approvedBy: {
        id: number;
        code: string;
        name: string;
      };
    }
  ];
}
