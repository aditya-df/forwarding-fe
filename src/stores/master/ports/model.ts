import { BaseData } from "../../basemodel";
import { Data as DataCity } from "../cities/model";

export class Data extends BaseData {
  portName!: string;
  code!: string;
  city!: DataCity;
}
