import { StateCreator } from "zustand";
import { State } from "@/stores/basemodel";
import { Data } from "./model";
import { getData, postData, putData, deleteData, Action } from "@/lib/utils";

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
    let { page, limit, ...filter } = payload;
    // if (get().data.length > 0) return get().data;
    return await getData(
      `${
        process.env.NEXT_PUBLIC_BACKEND_API_URL
      }/${endpoint}?page=${page}&limit=${limit}${Object.entries(filter)
        .map(([key, value]) => `&${key}=${value}`)
        .join("")}`,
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
    return await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/shipment-order-settlement/filter?shipmentOrderId=${shipmentOrderId}&customerId=${customerId}&customerType=${customerType}&transactionType=${transactionType}`,
      set,
      get
    );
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
          return {
            ...data,
            accountId: account?.id,
            customerId: customer?.id,
          };
        }),
    };
    delete body.id;
    delete body.items;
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
