import { StateCreator } from "zustand";
import { State } from "@/stores/basemodel";
import { Data } from "./model";
import { getData, postData, putData, deleteData, Action } from "@/lib/utils";

const endpoint = "payment-request";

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
    // if (get().data.length > 0) return get().data;
    return await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}?page=${page}&limit=${limit}&searchFieldName=${searchFieldName}&searchQuery=${searchQuery}`,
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
    delete obj.id;
    return await postData<any>(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}`,
      obj,
      set,
      get
    );
  },
  update: async (obj: Data) => {
    const body = {
      ...obj,
      id: parseInt(obj.id?.toString() || ""),
      customerId: parseInt(obj.customer?.id?.toString() || ""),
      personalId: parseInt(obj.personal?.id?.toString() || ""),
      incomeCostItem: obj.incomeCostItem.map((item: any) => {
        const {
          id,
          account,
          customer,
          fakturNumber,
          fakturDate,
          isDeleted,
          createdAt,
          updatedAt,
          ...data
        } = item;

        const payload = {
          ...data,
        };
        if (id && (typeof id === "number" || !isNaN(Number(id)))) {
          payload.id = typeof id === "number" ? id : Number(id);
        }

        return payload;
      }),
    };
    return await putData<any>(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/header/${body.id}`,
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
