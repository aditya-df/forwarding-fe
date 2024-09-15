import { BaseData } from "../../basemodel";
import { Data as DataCompany } from "../companies/model";
export class Data extends BaseData {
  code!: string;
  name!: string;
  email!: string;
  password!: string;
  confirmPassword?: string;
  company!: DataCompany;
  userType!: string | "User" | "Admin Company";
  departmentId!: string | undefined; ///
  positionTitle!: string | "Director" | "General Manager" | "Manager" | "Staff";
  jobs!: any[];
}
