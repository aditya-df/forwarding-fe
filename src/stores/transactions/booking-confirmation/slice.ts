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
  processFilter,
} from "@/lib/utils";

// ,

const endpoint = "booking-confirmations";

const initialState: State<Data> = State.getInstance();

export interface Slice extends State<Data>, Action<Data> {}

export const createSlice: StateCreator<Slice, [], [], Slice> = (set, get) => ({
  ...initialState,

  setSelectedData: (obj) => set(() => ({ selectedData: obj })),
  setLimit: (limit) => set(() => ({ limit })),
  setPage: (page) => set(() => ({ page })),

  getList: async (payload) => {
    let { page, limit, filter } = payload;

    const { specialValues, searchFieldName, searchQuery } = processFilter(
      filter || [],
      ["refType", "anotherSpecialKey"]
    );

    let searchByRefType = specialValues.refType || "";

    // if (get().data.length > 0) return get().data;
    const response = await getData(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${endpoint}?page=${page}&limit=${limit}&searchFieldName=${searchFieldName}&searchQuery=${searchQuery}&refType=${searchByRefType}`,
      set,
      get
    );

    const keysToConvert = [
      "bookingConfirmationCargo.volume",
      "bookingConfirmationProfitloss.buyingRate",
      "bookingConfirmationProfitloss.sellingRate",
      "bookingConfirmationProfitloss.totalCostCTCIDR",
      "bookingConfirmationProfitloss.totalCostCTCUSD",
      "bookingConfirmationProfitloss.totalCostIDR",
      "bookingConfirmationProfitloss.totalCostUSD",
      "bookingConfirmationProfitloss.totalIDR",
      "bookingConfirmationProfitloss.totalIncomeCTCIDR",
      "bookingConfirmationProfitloss.totalIncomeCTCUSD",
      "bookingConfirmationProfitloss.totalIncomeIDR",
      "bookingConfirmationProfitloss.totalIncomeUSD",
      "bookingConfirmationProfitloss.totalPpnIDR",
      "bookingConfirmationProfitloss.totalPpnUSD",
      "bookingConfirmationProfitloss.totalUSD",
      "bookingConfirmationProfitloss.kursRate",
      "bookingConfirmationProfitloss.totalCostIDR",
      "bookingConfirmationProfitloss.totalIncomeUSD",
      "bookingConfirmationProfitloss.incomeCost[].convertedIDR",
      "bookingConfirmationProfitloss.incomeCost[].convertedUSD",
      "bookingConfirmationProfitloss.incomeCost[].originalAmount",
      "bookingConfirmationProfitloss.incomeCost[].perUnitCost",
      "bookingConfirmationProfitloss.incomeCost[].totalAmount",
      "bookingConfirmationProfitloss.incomeCost[].totalTax",
    ];

    return {
      ...response,
      data: convertKeysToNumber(response.data, keysToConvert),
    };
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
      customerId: obj.customer?.id,
      jobCode: obj.job?.jobCode,
      principleId: obj.principle?.id,
      consigneeId: obj.consignee?.id,
      consigneeAddress:
        obj.consignee?.contactAddress?.[0].address || obj.consigneeAddress,
      bookingPartyId: obj.bookingParty?.id,
      bookingPartyAddress:
        obj.bookingParty?.contactAddress?.[0].address ||
        obj.bookingPartyAddress,
      shipperId: obj.shipper?.id,
      shipperAddress:
        obj.shipper?.contactAddress?.[0].address || obj.shipperAddress,
      marketingUserId:
        (obj.marketing && "id" in obj.marketing && obj.marketing?.id) ||
        obj.marketingUser?.id,
      marketingName:
        obj.marketing && !("id" in obj.marketing) ? obj.marketing.name : "",

      bookingConfirmationDetail: {
        ...obj.bookingConfirmationDetail,
        agentId: obj.bookingConfirmationDetail?.agent?.id,
        airlineId: obj.bookingConfirmationDetail?.airline?.id,
        carrierId: obj.bookingConfirmationDetail?.carrier?.id,
        deliveryId: obj.bookingConfirmationDetail?.delivery?.id,
        depoId: obj.bookingConfirmationDetail?.depo?.id,
        emklId: obj.bookingConfirmationDetail?.emkl?.id,
        portDischargeId: obj.bookingConfirmationDetail?.portDischarge?.id,
        portLoadingId: obj.bookingConfirmationDetail?.portLoading?.id,
        receiptId: obj.bookingConfirmationDetail?.receipt?.id,
        vesselId: obj.bookingConfirmationDetail?.vessel?.id,
        creditTerm:
          obj.bookingConfirmationDetail?.creditTerm === "true" ? true : false,
      },
    };

    delete (body as any).customer;
    delete (body as any).job;
    delete (body as any).principle;
    delete (body as any).consignee;
    delete (body as any).bookingParty;
    delete (body as any).marketing;
    delete (body as any).shipper;
    delete (body as any).bookingConfirmationDetail.agent;
    delete (body as any).bookingConfirmationDetail.airline;
    delete (body as any).bookingConfirmationDetail.carrier;
    delete (body as any).bookingConfirmationDetail.delivery;
    delete (body as any).bookingConfirmationDetail.depo;
    delete (body as any).bookingConfirmationDetail.portDischarge;
    delete (body as any).bookingConfirmationDetail.portLoading;
    delete (body as any).bookingConfirmationDetail.receipt;
    delete (body as any).bookingConfirmationDetail.vessel;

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
      customerId: obj.customer?.id,
      jobCode: obj.job?.jobCode,
      principleId: obj.principle?.id,
      consigneeId: obj.consignee?.id,
      consigneeAddress:
        obj.consignee?.contactAddress?.[0].address || obj.consigneeAddress,
      bookingPartyId: obj.bookingParty?.id,
      bookingPartyAddress:
        obj.bookingParty?.contactAddress?.[0].address ||
        obj.bookingPartyAddress,
      shipperId: obj.shipper?.id,
      shipperAddress:
        obj.shipper?.contactAddress?.[0].address || obj.shipperAddress,
      marketingUserId:
        (obj.marketing && "id" in obj.marketing && obj.marketing?.id) ||
        obj.marketingUser?.id,
      marketingName:
        obj.marketing && !("id" in obj.marketing) ? obj.marketing.name : "",

      bookingConfirmationDetail: {
        ...obj.bookingConfirmationDetail,
        agentId: obj.bookingConfirmationDetail?.agent?.id,
        airlineId: obj.bookingConfirmationDetail?.airline?.id,
        carrierId: obj.bookingConfirmationDetail?.carrier?.id,
        deliveryId: obj.bookingConfirmationDetail?.delivery?.id,
        depoId: obj.bookingConfirmationDetail?.depo?.id,
        emklId: obj.bookingConfirmationDetail?.emkl?.id,
        portDischargeId: obj.bookingConfirmationDetail?.portDischarge?.id,
        portLoadingId: obj.bookingConfirmationDetail?.portLoading?.id,
        receiptId: obj.bookingConfirmationDetail?.receipt?.id,
        vesselId: obj.bookingConfirmationDetail?.vessel?.id,
        creditTerm: obj.customer?.creditTermDays ? true : false,
      },
    };
    delete (body as any).customer;
    delete (body as any).job;
    delete (body as any).principle;
    delete (body as any).consignee;
    delete (body as any).bookingParty;
    delete (body as any).marketing;
    delete (body as any).shipper;
    delete (body as any).bookingConfirmationDetail.agent;
    delete (body as any).bookingConfirmationDetail.airline;
    delete (body as any).bookingConfirmationDetail.carrier;
    delete (body as any).bookingConfirmationDetail.delivery;
    delete (body as any).bookingConfirmationDetail.depo;
    delete (body as any).bookingConfirmationDetail.portDischarge;
    delete (body as any).bookingConfirmationDetail.portLoading;
    delete (body as any).bookingConfirmationDetail.receipt;
    delete (body as any).bookingConfirmationDetail.vessel;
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
