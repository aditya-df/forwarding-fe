import { BaseData } from "../../basemodel";
import { Data as ContinentData } from "../continents/model";
export class Data extends BaseData {
  name!: string;
  internationalCode!: string;
  continent?: ContinentData;
}
