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

const endpoint = "estimate-profitloss/income-cost-item";

const initialState: State<Data> = State.getInstance();

export interface Slice extends State<Data>, Action<Data> {}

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
    return await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}?page=${page}&limit=${limit}&searchFieldName=${searchFieldName}&searchQuery=${searchQuery}`,
      set,
      get
    );
  },
  getDetail: async (id: string) => {
    const response = await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/item-list/${id}`,
      set,
      get
    );
    const keysToConvert = [
      "[].convertedIDR",
      "[].convertedUSD",
      "[].originalAmount",
      "[].perUnitCost",
      "[].totalAmount",
      "[].totalTax",
    ];

    return convertKeysToNumber(response, keysToConvert);
  },
  create: async (obj: Data) => {
    return await postData<any>(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/create-per-item`,
      { ...obj },
      set,
      get
    );
  },
  update: async (obj: Data) => {
    const body = {
      ...obj,
      id: parseInt(obj.id?.toString() || "0"),
      customerId: obj.customerId || obj.customer?.id,
      accountId: obj.accountId || obj.account?.id,
    };
    return await putData<any>(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/update-per-item/${obj.id}`,
      body,
      set,
      get
    );
  },
  delete: async (id: string) => {
    return await deleteData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/delete/${id}`,
      id,
      set,
      get
    );
  },
});
