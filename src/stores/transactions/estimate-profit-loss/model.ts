import { BaseData } from "../../basemodel";
import { Data as DataShipmentOrder } from "../shipment-order/model";
import { Data as DataContact } from "../../master/contacts/model";
import { Data as DataAccount } from "../../master/accounts/model";

export class Data extends BaseData {
  shipmentOrder?: DataShipmentOrder;
  kursRate!: number;
  marginRatioProfit?: number;
  marginRatioCost?: number;
  totalIDR?: number;
  totalUSD?: number;
  grandTotal?: number;
  buyingRate?: number | string;
  sellingRate?: number | string;

  totalIncomeCTCIDR!: number;
  totalIncomeCTCUSD!: number;
  totalCostCTCIDR!: number;
  totalCostCTCUSD!: number;

  totalIncomeIDR!: number;
  totalIncomeUSD!: number;

  totalCostIDR!: number;
  totalCostUSD!: number;

  estimateShipperIDR!: number;
  estimateShipperUSD!: number;
  estimateAgentIDR!: number;
  estimateAgentUSD!: number;

  estimateIncShipperIDR?: number;
  estimateIncShipperUSD?: number;
  estimateIncAgentIDR?: number;
  estimateIncAgentUSD?: number;
  estimateCostSSLineIDR?: number;
  estimateCostSSLineUSD?: number;
  estimateCostEMKLIDR?: number;
  estimateCostEMKLUSD?: number;
  estimateCostShipperIDR?: number;
  estimateCostShipperUSD?: number;
  estimateCostAgentIDR?: number;
  estimateCostAgentUSD?: number;
  estimateCostDepoIDR?: number;
  estimateCostDepoUSD?: number;

  totalPpnIDR!: number;
  totalPpnUSD!: number;

  "paymentFrom": null;
  "paymentType": null;
  "paymentTo": null;
  "paymentRate": null;
  "dnVendor": null;
  "dateExchangeRate": null;

  items: any;
}

export class IncomeCostItem {
  //singleton pattern
  private static _instance: IncomeCostItem;

  id?: string;
  eplId?: number | undefined;
  customerType!: string | undefined;
  transactionType!: string | undefined;
  description!: string | undefined;
  kursType!: string | undefined;
  containerSize!: string | number | undefined;
  quantity!: number | undefined;
  perUnitCost!: number | undefined;
  totalAmount!: number | undefined;
  customerId!: string | undefined;
  customer!: DataContact | undefined;
  tabName?: string | undefined;
  account?: DataAccount | undefined;
  accountId?: string | undefined;
  convertedUSD?: number | undefined;
  convertedIDR?: number | undefined;
  costToCost?: boolean;
  costTrucking?: boolean;
  isIncludeVAT10?: boolean;
  isIncludeVAT11?: boolean;
  isIncludeVAT1?: boolean;
  isIncludeVAT?: boolean;
  paidStatus?: string;
  totalTax!: number | undefined;

  private constructor(
    eplId: number | undefined,
    customerType: string | undefined,
    transactionType: string | undefined,
    description: string | undefined,
    kursType: string | undefined,
    containerSize: string | undefined,
    quantity: number | undefined,
    perUnitCost: number | undefined,
    totalAmount: number | undefined,
    customerId: string | undefined
  ) {
    this.eplId = eplId;
    this.customerType = customerType;
    this.transactionType = transactionType;
    this.description = description;
    this.kursType = kursType;
    this.containerSize = containerSize;
    this.quantity = quantity;
    this.perUnitCost = perUnitCost;
    this.totalAmount = totalAmount;
    this.customerId = customerId;
    this.costToCost = false;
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
        undefined
      ))
    );
  }
}
