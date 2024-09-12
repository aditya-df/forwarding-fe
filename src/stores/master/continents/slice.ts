import { StateCreator } from "zustand";
import { State } from "@/stores/basemodel";
import { Data } from "./model";
import { getData, postData, putData, deleteData, Action } from "@/lib/utils";

// ,

const endpoint = "continents";

const initialState: State<Data> = State.getInstance();

export interface Slice extends State<Data>, Action<Data> {}

export const createSlice: StateCreator<Slice, [], [], Slice> = (set, get) => ({
  ...initialState,

  setSelectedData: (obj) => set(() => ({ selectedData: obj })),
  setLimit: (limit) => set(() => ({ limit })),
  setPage: (page) => set(() => ({ page })),

  getList: async (payload) => {
    let { page, limit, ...filter } = payload;
    if (get().data.length > 0) return get().data;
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
  getDetail: async (id: string) => {
    return await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/${id}`,
      set,
      get
    );
  },
  create: async (obj: Data) => {
    return await postData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}`,
      obj,
      set,
      get
    );
  },
  update: async (obj: Data) => {
    return await putData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/${obj.id}`,
      obj,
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
