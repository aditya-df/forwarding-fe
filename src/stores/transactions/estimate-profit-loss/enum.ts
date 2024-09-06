export enum LoadStatus {
  FCL = "FCL",
  LCL = "LCL",
  OTHER = "OTHER",
}
export enum TypeOfService {
  FCL_FCL_CY_CY = "FCL/FCL-CY/CY",
  FCL_LCL_CY_CFS = "FCL/LCL-CY/CFS",
  LCL_FCL_CFS_CY = "LCL/FCL-CFS/CY",
  LCL_LCL_CFS_CFS = "LCL/LCL-CFS/CFS",
  LCL_LCL_CFS_CFS_Groupage = "LCL/LCL-CFS/CFS (Groupage)",
}

export enum ContainerStatus {
  GROUPPAGE = "Groupage",
  PARTOF = "Part Of",
  NONE = "None",
}

export enum JobType {
  LCL_Console = "LCL Console",
  LCL_CoLoad = "LCL Co-Load",
  LCL_Submarine = "LCL Submarine",
  FCL = "FCL",
  OTHERSERVICE = "Other Service",
}

export enum JobCategory {
  FORWARDING = "Forwarding",
  NVOCC = "NVOCC",
}

export enum VesselType {
  FEEDER = "Feeder",
  MOTHER = "Mother",
}

export enum ContainerSize {
  SMALL = 20,
  MEDIUM = 40,
  LARGE = 45,
}

export enum TypeTransporter {
  PICKUP_GRANDMAX = "PICKUP/GRANDMAX",
  CONTAINER = "CONTAINER",
  LCL = "LCL",
  CDD_CDE = "CDD/CDE",
  FUSO = "FUSO",
  TRONTON = "TRONTON",
  WINGBOX = "WINGBOX",
  TRAILER = "TRAILER",
  CDDL = "CDDL",
}

export enum PrintSetting {
  NONE = "None",
  THREESHEET = "3",
  SEAWAYBILL = "Seawaybill",
}

export enum ReleaseStatus {
  TELEXRELEASE = "Telex Release",
  SEAWAYBILL = "Seawaybill",
}

export enum ContainerStatusInfo {
  STORED = "Stored",
  GATE_IN = "Gate In",
  LOADED = "Loaded",
  DEPARTURE = "Departure",
  ARRIVED = "Arrived",
  UNLOADED = "Unloaded",
  GATE_OUT = "Gate Out",
  CONTAINER_EMPTY_TO_SHIPPER = "Container empty to shipper",
  DISCHARGED_AND_WAITING_FOR_TRANSSHIPMENT = "Discharged and waiting for transshipment",
  TRANSSHIPMENT_CONTAINER_LOADED_ON_VESSEL = "Transshipment container loaded on vessel",
  PICK_UP_BY_CONSIGNEE = "Pick up by consignee",
  CONTAINER_TO_CONSIGNEE = "Container to Consignee",
  CONTAINER_TO_PORT_OF_DELIVERY = "Container to Port of Delivery",
  WAREHOUSE = "Warehouse",
  PACKING_PROCESS = "Packing process",
  TS_WAREHOUSE = "T/S warehouse",
  ON_DELIVERY = "On delivery",
  DOOR_DELIVERY = "Door delivery",
  RECEIVED_AT_DOOR = "Received at door",
}
