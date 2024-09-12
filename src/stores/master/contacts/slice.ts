import { StateCreator } from "zustand";
import { State } from "@/stores/basemodel";
import { Data } from "./model";
import { getData, postData, putData, deleteData, Action } from "@/lib/utils";

// ,

const endpoint = "contacts";

const initialState: State<Data> = State.getInstance();

export interface Slice extends State<Data>, Action<Data> {}

export const createSlice: StateCreator<Slice, [], [], Slice> = (set, get) => ({
  ...initialState,

  setSelectedData: (obj) => set(() => ({ selectedData: obj })),
  setLimit: (limit) => set(() => ({ limit })),
  setPage: (page) => set(() => ({ page })),

  getList: async (payload) => {
    let { page, limit, searchByContactType, ...filter } = payload;
    if (!searchByContactType) searchByContactType = "";
    // if (get().data.length > 0) return get().data;
    return await getData(
      `${
        process.env.NEXT_PUBLIC_BACKEND_API_URL
      }/${endpoint}?page=${page}&limit=${limit}&searchByContactType=${searchByContactType}${Object.entries(
        filter
      )
        .map(([key, value]) => `&${key}=${value}`)
        .join("")}`,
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
      creditTermUSD: parseInt(obj.creditTermUSD),
      creditTermIDR: parseInt(obj.creditTermIDR),
      creditTermDays: parseInt(obj.creditTermDays),
      cityId: obj.city.id,
      groupId: obj.group?.id,
      principles: obj.principles?.map((principle) => principle.id),
    };

    delete (body as any).city;
    delete (body as any).group;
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
      creditTermUSD: parseInt(obj.creditTermUSD),
      creditTermIDR: parseInt(obj.creditTermIDR),
      creditTermDays: parseInt(obj.creditTermDays),
      cityId: obj.city.id,
      groupId: obj.group?.id,
      principles: obj.principles?.map((principle) => principle.id),
    };

    delete (body as any).city;
    delete (body as any).group;
    return await putData<any>(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/${obj.id}`,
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
