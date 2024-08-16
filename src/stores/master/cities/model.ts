import { BaseData } from "../../basemodel";
import { Data as DataCountry } from "../countries/model";

export class Data extends BaseData {
  name!: string;
  internationalCode!: string;
  country!: DataCountry;
}
