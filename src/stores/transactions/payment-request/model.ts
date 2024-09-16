import { BaseData } from "../../basemodel";
import { Data as DataShipmentOrder } from "../shipment-order/model";
import { Data as DataContact } from "../../master/contacts/model";
import { Data as DataPrinciple } from "../../master/principles/model";
import { Data as DataUser } from "../../master/users/model";
import { IncomeCostItem } from "../estimate-profit-loss/model";

export class Data extends BaseData {
  referenceNumber?: string;
  paymentTo!: string;
  paymentRequestType!: string;
  totalPaymentUSD!: number;
  totalPaymentIDR!: number;
  costToCost!: string | Boolean;
  shipmentOrderId!: number;
  shipmentOrder?: DataShipmentOrder;
  customerId!: number; // contact
  customer?: DataContact;
  principleId!: number; // user
  principle?: DataPrinciple;
  personalId!: number; // contact
  personal?: DataUser;
  buyingRate!: number;
  sellingRate!: number;
  kursRate!: number;
  ppnIDR!: number;
  ppnUSD!: number;
  isPaidUSD!: boolean;
  isPaidIDR!: boolean;

  incomeCostItem: IncomeCostItem[] = [];
}
