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

const endpoint = "shipment-orders";

const initialState: State<Data> = State.getInstance();

export interface Slice extends State<Data>, Action<Data> {}

export const createSlice: StateCreator<Slice, [], [], Slice> = (set, get) => ({
  ...initialState,

  setSelectedData: (obj) => set(() => ({ selectedData: obj })),
  setLimit: (limit) => set(() => ({ limit })),
  setPage: (page) => set(() => ({ page })),

  getList: async (payload) => {
    let { page, limit, estimateType, filter } = payload;

    let searchFieldName = "";
    let searchQuery = "";
    if (filter) {
      searchFieldName = filter.map((obj) => Object.keys(obj)[0]).join(",");
      searchQuery = filter.map((obj) => Object.values(obj)[0]).join(",");
    }
    // if (get().data.length > 0) return get().data;
    return await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}?page=${page}&limit=${limit}` +
        (estimateType ? `&estimateType=${estimateType}` : "") +
        `&searchFieldName=${searchFieldName}&searchQuery=${searchQuery}`,
      set,
      get
    );
  },
  getDetail: async (id: string) => {
    const response = await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}/${id}`,
      set,
      get
    );
    const keysToConvert = [
      "bookingConfirmation.bookingConfirmationDetail.cbmValue",
      "bookingConfirmation.bookingConfirmationDetail.collieValue",
      "bookingConfirmation.bookingConfirmationDetail.heightValue",
      "bookingConfirmation.bookingConfirmationDetail.kgsValue",
      "bookingConfirmation.bookingConfirmationDetail.lengthValue",
      "bookingConfirmation.bookingConfirmationDetail.widthValue",
    ];
    const convertedData = convertKeysToNumber(response, keysToConvert);
    get().setSelectedData(convertedData);
    return convertedData;
  },
  create: async (obj: Data) => {
    const body = { bookingConfirmationId: obj.id };
    return await postData<any>(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}`,
      body,
      set,
      get
    );
  },
  update: async (obj: Data) => {
    const { shipper, consignee, party, ...objectShipmentInstructionDetail } =
      obj.shipmentInstructionDetail;

    const body = {
      ...obj,
      shipmentStatus: obj.bookingConfirmation?.shipmentStatus,
      principleId: obj.bookingConfirmation?.principle?.id,
      sslLineId:
        obj.bookingConfirmation?.bookingConfirmationDetail?.carrier?.id,
      emklId: obj.bookingConfirmation?.bookingConfirmationDetail?.emkl?.id,
      depoId: obj.bookingConfirmation?.bookingConfirmationDetail?.depo?.id,
      transporterId:
        obj.bookingConfirmation?.bookingConfirmationDetail?.transporter?.id,
      agentId: obj.bookingConfirmation?.bookingConfirmationDetail?.agent?.id,
      shipperId: obj.bookingConfirmation?.shipper?.id,
      consigneeId: obj.bookingConfirmation?.consignee?.id,

      shipmentVesselDetail: obj.shipmentVesselDetail?.map((item) => ({
        vesselId: item.vessel?.id,
        cityId: item.city?.id,
        voyage: item.voyage,
        estimateTimeDelivery: item.estimateTimeDelivery,
        vesselType: item.vesselType,
      })),

      shipmentInstructionDetail: {
        ...objectShipmentInstructionDetail,
      },

      shipmentContainerInfo: obj.shipmentContainerInfo?.map((item: any) => {
        const { id, ...data } = item;
        const payload = {
          ...data,
        };
        if (id && (typeof id === "number" || !isNaN(Number(id)))) {
          payload.id = typeof id === "number" ? id : Number(id);
        }
        return payload;
      }),
    };

    //need
    //   [
    //     "shipmentInstructionDetail.id",
    //     "shipmentInstructionDetail.updateSICount",
    //     "shipmentInstructionDetail.lastUpdateSI",
    //     "shipmentInstructionDetail.printSICount",
    //     "shipmentInstructionDetail.printDateSI",
    //     "shipmentInstructionDetail.printSISetting",
    //     "shipmentInstructionDetail.freightOBLSI",
    // ]

    delete body.id;
    delete body.bookingConfirmation;
    delete body.shipper;
    delete body.consignee;
    delete body.party;
    delete body.billOfLading;
    delete body.portDischarge;
    delete body.portLoading;
    delete body.freightOBLCollect;
    delete body.freightHBLCollect;
    delete body.payableOBLBy;
    delete body.payableHBLBy;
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
