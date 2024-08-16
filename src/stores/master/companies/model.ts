import { BaseData } from "../../basemodel";
import { Data as DataCity } from "../cities/model";

export class Data extends BaseData {
  name!: string;
  code!: string;
  internationalName!: string;
  initialName!: string;
  city!: DataCity;
  address!: string;
  timezone!: string;
  postalCode?: string;
  phone?: string;
  fax?: string;
  email?: string;
  emailCs?: string;
  npwp?: string;
  nppkp?: string;
  taxName?: string;
  taxAddress?: string;
  taxApproval?: string;
}
