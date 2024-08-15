import { BaseData } from "../basemodel";
import { Data as DataCity } from "../cities/model";
import { Data as DataUser } from "../users/model";
import { Data as DataGroup } from "../groups/model";
import { Data as DataPrinciple } from "../principles/model";
export class Data extends BaseData {
  name!: string;
  contactStatus!: string;
  code!: string;
  contact!: string;
  postalCode!: string;
  shipmentStatus!: string;
  phone?: string;
  fax?: string;
  npwp?: string;
  nppkp?: string;
  nik?: string;
  email?: string;
  city!: DataCity;
  marketingUser!: DataUser;
  oversea!: boolean;
  contactType!: any[];
  picName?: string;
  picPhone?: string;
  picEmail?: string;
  contactAddress?: { address: string }[];

  group!: DataGroup;
  principles!: any[];
  creditTermDays!: string;
  creditTermIDR!: string;
  creditTermUSD!: string;

  contactBanks!: any[];
}
