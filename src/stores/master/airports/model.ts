import { BaseData } from "../../basemodel";
import { Data as DataCity } from "../cities/model";
export class Data extends BaseData {
  airportName!: string;
  airportCode!: string;
  city!: DataCity;
}
