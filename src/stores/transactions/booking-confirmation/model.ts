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

export enum TransactionType {
  "COST",
  "INCOME",
}
export enum KursType {
  "USD",
  "IDR",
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
  GPL = "GPL - General Packaging",
  ALU = "ALU - ALUMINIUM PLT(S)",
  BAG = "BAG - BAG(S)",
  BLE = "BLE - BALE(S)",
  BOX = " BOX - BOX(ES)",
  CS = "CS - CASE(S)",
  CTN = "CARTON(S)",
  EA = "EA - EACH",
  LCL = "LCL - CBM",
  PAL = "PAL - PAL(S)",
  PCS = "PCS - PIECE(S)",
  PKG = "PKG - PACKAGE(S)",
  PLT = "PLT - PALLET(S)",
  PLY = "PLY - PLYWOOD(S)",
  ROL = "ROL - ROLL(S)",
  SET = "SET - SET",
  UNT = "UNIT (S)",
  WCR = "WOODEN CRATE(S)",
}
interface EstimatedProfitLossItem {
  account: DataAccount;
  customerType: string;
  customer: DataContact;
  transactionType: TransactionType;
  description: string;
  kursType: KursType;
  originalUSD: number;
  originalIDR: number;
  costToCost: boolean;
  convertedIDR: number;
  convertedUSD: number;
  quantity: number;
  perUnitCost: number;
  totalAmount: number;
}

export class Data extends BaseData {
  bookingDate!: string;
  job!: DataJob;
  customer!: DataContact;
  customerAddress!: string;
  customerPic!: string;
  customerEmail!: string;
  customerPhone!: string;
  principle!: DataPrinciple;
  bookingParty!: DataContact;
  consignee!: DataContact;
  shipper!: DataContact;
  marketing!: DataUser;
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
    airline: DataAirport;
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
    containerType: ContainerType;
    creditTerm: boolean;
    detailRemark: string;
    voyageNo: string;
    flightNo: string;
  };
  bookingConfirmationCargo!: {
    marksNumber: string;
    cargoDescription: string;
    numberOfPackage: string;
    packagingType: PackageType;
    grossWeight: number;
    volume: number;
    chargable: string;
    specialInstruction: string;
  };
  bookingConfirmationProfitloss!: {
    kursRate: number;
    marginRatioProfit: number;
    marginRatioCost: number;
    totalIDR: number;
    totalUSD: number;
    buyingRate: number;
    sellingRate: number;
    totalIncomeIDR: number;
    totalIncomeUSD: number;
    totalCostIDR: number;
    totalCostUSD: number;
    incomeCost: EstimatedProfitLossItem[];
  };

  bookingStatus?: string;
  approvalData?: string;
}
