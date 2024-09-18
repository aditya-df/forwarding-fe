import { BaseData } from "../../basemodel";
import { Data as DataCity } from "../cities/model";
import { Data as DataUser } from "../users/model";
import { Data as DataGroup } from "../groups/model";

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
  picFinanceName?: string;
  picFinancePhone?: string;
  picFinanceEmail?: string;
  picEksimName?: string;
  picEksimPhone?: string;
  picEksimEmail?: string;
  contactAddress?: { address: string }[];

  group?: DataGroup;
  groupId?: string;
  principles?: any[];
  creditTermDays!: string;
  creditTermIDR!: string;
  creditTermUSD!: string;

  contactBanks!: any[];
}
