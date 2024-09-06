import { BaseData } from "../../basemodel";
import { Data as DataShipmentOrder } from "../shipment-order/model";
import { Data as DataContact } from "../../master/contacts/model";
import { Data as DataAccount } from "../../master/accounts/model";

export class Data extends BaseData {
  //singleton pattern
  private static _instance: Data;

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
    super();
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
