import { StateCreator } from "zustand";
import { State } from "@/stores/basemodel";
import { Data } from "./model";
import {
  getData,
  postData,
  putData,
  deleteData,
  Action,
  convertKeysToNumber,
} from "@/lib/utils";

const endpoint = "estimate-profitloss";

const initialState: State<Data> = State.getInstance();

interface customAction {
  getFilterBy: (obj: {
    shipmentOrderId: number;
    customerType: string;
    transactionType: string;
    customerId: number;
  }) => any;
}
export interface Slice extends State<Data>, Action<Data>, customAction {}

export const createSlice: StateCreator<Slice, [], [], Slice> = (set, get) => ({
  ...initialState,

  setSelectedData: (obj) => set(() => ({ selectedData: obj })),
  setLimit: (limit) => set(() => ({ limit })),
  setPage: (page) => set(() => ({ page })),

  getList: async (payload) => {
    let { page, limit, filter } = payload;

    let searchFieldName = "";
    let searchQuery = "";
    if (filter) {
      searchFieldName = filter.map((obj) => Object.keys(obj)[0]).join(",");
      searchQuery = filter.map((obj) => Object.values(obj)[0]).join(",");
    }
    // if (get().data.length > 0) return get().data;
    return await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}?page=${page}&limit=${limit}&searchFieldName=${searchFieldName}&searchQuery=${searchQuery}`,
      set,
      get
    );
  },
  getFilterBy: async ({
    shipmentOrderId,
    customerId,
    customerType,
    transactionType,
  }) => {
    const response = await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/shipment-order-settlement/filter?shipmentOrderId=${shipmentOrderId}&customerId=${customerId}&customerType=${customerType}&transactionType=${transactionType}`,
      set,
      get
    );
    const keysToConvert = [
      "estimateAgentIDR",
      "estimateAgentUSD",
      "estimateShipperIDR",
      "estimateShipperUSD",
      "grandTotal",
      "kursRate",
      "sellingRate",
      "totalCostCTCIDR",
      "totalCostCTCUSD",
      "totalCostIDR",
      "totalCostUSD",
      "totalIDR",
      "totalIncomeCTCIDR",
      "totalIncomeCTCUSD",
      "totalIncomeIDR",
      "totalIncomeUSD",
      "totalUSD",
      "totalPpnIDR",
      "totalPpnUSD",
      "incomeCost[].convertedIDR",
      "incomeCost[].convertedUSD",
      "incomeCost[].originalAmount",
      "incomeCost[].perUnitCost",
      "incomeCost[].totalAmount",
      "incomeCost[].totalTax",
    ];

    return convertKeysToNumber(response, keysToConvert);
  },
  getDetail: async (id: string) => {
    return await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/${id}`,
      set,
      get
    );
  },
  create: async (obj: Data) => {
    const body = {
      ...obj,
      shipmentOrderId: obj.shipmentOrder?.id,
      incomeCost: obj.items
        .flatMap((item: any) => item.items)
        .map((item: any) => {
          const {
            id,
            eplId,
            account,
            customer,
            totalTax,
            isIncludeVAT10,
            isIncludeVAT11,
            isIncludeVAT1,
            isIncludeVAT,
            fakturNumber,
            fakturDate,
            isDeleted,
            createdAt,
            updatedAt,
            ...data
          } = item;
          const payload = {
            ...data,
            accountId: account?.id,
            customerId: customer?.id,
          };
          // if (id && (typeof id === "number" || !isNaN(Number(id)))) {
          //   payload.id = typeof id === "number" ? id : Number(id);
          // }

          return payload;
        }),
    };
    delete body.id;
    delete body.items;
    console.log(body);
    return await postData<any>(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}`,
      body,
      set,
      get
    );
  },
  update: async (obj: Data) => {
    const body = {
      ...obj,
      id: parseInt(obj.id?.toString() || ""),
      shipmentOrderId: obj.shipmentOrder?.id,
      incomeCost: obj.items
        .flatMap((item: any) => item.items)
        .map((item: any) => {
          const {
            id,
            account,
            customer,
            totalTax,
            isIncludeVAT10,
            isIncludeVAT11,
            isIncludeVAT1,
            isIncludeVAT,
            fakturNumber,
            fakturDate,
            isDeleted,
            createdAt,
            updatedAt,
            ...data
          } = item;

          const payload = {
            ...data,
            accountId: account?.id,
            customerId: customer?.id,
          };
          if (id && (typeof id === "number" || !isNaN(Number(id)))) {
            payload.id = typeof id === "number" ? id : Number(id);
          }

          return payload;
        }),
    };
    delete body.items;
    return await putData<any>(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/${body.id}`,
      body,
      set,
      get
    );
  },
  delete: async (id: string) => {
    return await deleteData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/${id}`,
      id,
      set,
      get
    );
  },
});
