import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import { State } from "@/stores/basemodel";

import { getSession } from "next-auth/react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function dateFormat(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export function formatCurrencyIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0, // Adjust this if you need decimal places
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2, // Typically USD is displayed with 2 decimal places
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(value: string): string {
  if (/^[0-9,]*$/.test(value)) {
    const rawValue = value.replace(/,/g, "");
    return rawValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  return value.slice(0, -1);
}

export function removeCommas(str: string): string {
  return str.replace(/,/g, "");
}

export function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c == "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export const processFilter = (filter: any[], specialKeys: string[]) => {
  let specialValues: { [key: string]: any } = {};
  let searchFieldName = "";
  let searchQuery = "";

  if (filter) {
    const filteredFilter = filter.filter(
      (obj) => !specialKeys.includes(Object.keys(obj)[0])
    );

    specialKeys.forEach((key) => {
      const specialItem = filter.find((item) => Object.keys(item)[0] === key);
      specialValues[key] = specialItem
        ? Object.values(specialItem)[0]
        : undefined;
    });

    searchFieldName = filteredFilter
      .map((obj) => Object.keys(obj)[0])
      .join(",");
    searchQuery = filteredFilter.map((obj) => Object.values(obj)[0]).join(",");
  }

  return { specialValues, searchFieldName, searchQuery };
};

export const fetchData = (
  store: any,
  pagination: { page: number; limit: number }
) => {
  const { page, limit } = pagination;
  store.getList({ page, limit });
};

export interface Action<T> {
  setSelectedData: (obj: State<T>["selectedData"]) => void;
  setLimit: (limit: number) => void;
  setPage: (page: number) => void;
  getList: (obj: {
    page: number;
    limit: number;
    forced?: boolean;
    departmentName?: string;
    searchByContactType?: string;
    estimateType?: string;
    filter?: { [key: string]: any }[];
  }) => void;
  getDetail: (id: string) => any;
  create: (obj: T) => any;
  update: (obj: T) => void;
  delete: (id: string) => void;
}
interface DataResponse<T> {
  data: T[];
  totalData: number;
  currentPage: number;
  limit: number;
  totalPages: number;
}

export async function getData<T>(
  url: string,
  set: (state: Partial<State<T>>) => void,
  get: () => State<T>
  // ): Promise<DataResponse<T>> {
): Promise<any> {
  set({ loading: true, error: false, errorData: null, success: false });

  const session = await getSession();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (session?.accessToken) {
    headers["Authorization"] = "Bearer " + session.accessToken;
  }

  return await fetch(url, {
    method: "GET",
    headers: headers,
  })
    .then(async (res) => await res.json())
    .then((data) => {
      set({ success: true, ...data, selectedData: data });
      return data;
    })
    .catch((err) => {
      console.log(err);
      set({ error: true, errorData: err });
      throw err;
    })
    .finally(() => set({ loading: false }));
}

export async function postData<T>(
  url: string,
  obj: T,
  set?: (state: Partial<State<T>>) => void,
  get?: () => State<T>
): Promise<T> {
  set && set({ loading: true, error: false, errorData: null, success: false });

  const session = await getSession();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (session?.accessToken) {
    headers["Authorization"] = "Bearer " + session.accessToken;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(obj),
    });

    const data = await response.json();
    if (!response.ok) {
      throw data;
    }
    set && get && set({ loading: false, data: [...get().data, data] });
    return data;
  } catch (err) {
    set && set({ loading: false, error: true, errorData: err });
    throw err;
  }
}

export async function putData<T>(
  url: string,
  obj: T,
  set?: (state: Partial<State<T>>) => void,
  get?: () => State<T>
): Promise<T> {
  set && set({ loading: true, error: false, errorData: null, success: false });

  const session = await getSession();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (session?.accessToken) {
    headers["Authorization"] = "Bearer " + session.accessToken;
  }

  try {
    const response = await fetch(url, {
      method: "PUT",
      headers: headers,
      body: JSON.stringify(obj),
    });

    const data = await response.json();
    if (!response.ok) {
      throw data;
    }
    const updatedData =
      get &&
      get().data.map((currData: any) =>
        currData.id === data.id ? { ...currData, ...data } : currData
      );
    set && set({ loading: false, data: updatedData });
    return data;
  } catch (err) {
    console.log(err);
    set && set({ error: true, errorData: err });
    throw err;
  } finally {
    set && set({ loading: false });
  }
}

export async function deleteData<T>(
  url: string,
  id: any,
  set: (state: Partial<State<T>>) => void,
  get: () => State<T>
): Promise<T> {
  set({ loading: true, error: false, errorData: null, success: false });

  const session = await getSession();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (session?.accessToken) {
    headers["Authorization"] = "Bearer " + session.accessToken;
  }

  return await fetch(url, {
    method: "DELETE",
    headers: headers,
  })
    .then((_) => {
      const updatedData = get().data.map((data: any) =>
        data.id === id ? { ...data, isDeleted: true } : data
      );
      set({ success: true, data: updatedData });
      return updatedData;
    })
    .catch((err) => {
      console.log(err);
      set({ error: true, errorData: err });
      return err;
    })
    .finally(() => set({ loading: false }));
}

export function convertKeysToNumber(data: any, keys: string[]): any {
  if (Array.isArray(data)) {
    return data.map((item) => {
      keys.forEach((key) => {
        if (key.startsWith("[]")) {
          const subKey = key.slice(3); // Remove the '[].' prefix
          if (item[subKey] !== undefined && item[subKey] !== null) {
            item[subKey] = parseFloat(item[subKey]);
          }
        } else if (key.includes("[]")) {
          const parts = key.split("[].");
          const baseKey = parts[0];
          const subKey = parts[1];
          const baseObj = getNestedValue(item, baseKey);
          if (Array.isArray(baseObj)) {
            setNestedValue(
              item,
              baseKey,
              baseObj.map((subItem: any) => {
                if (subItem[subKey] !== undefined && subItem[subKey] !== null) {
                  subItem[subKey] = parseFloat(subItem[subKey]);
                }
                return subItem;
              })
            );
          }
        } else {
          const value = getNestedValue(item, key);
          if (value !== undefined && value !== null) {
            setNestedValue(item, key, parseFloat(value));
          }
        }
      });
      return item;
    });
  }

  keys.forEach((key) => {
    if (key.includes("[]")) {
      const parts = key.split("[].");
      const baseKey = parts[0];
      const subKey = parts[1];
      const baseObj = getNestedValue(data, baseKey);
      if (Array.isArray(baseObj)) {
        setNestedValue(
          data,
          baseKey,
          baseObj.map((subItem: any) => {
            if (subItem[subKey] !== undefined && subItem[subKey] !== null) {
              subItem[subKey] = parseFloat(subItem[subKey]);
            }
            return subItem;
          })
        );
      }
    } else {
      const value = getNestedValue(data, key);
      if (value !== undefined && value !== null) {
        setNestedValue(data, key, parseFloat(value));
      }
    }
  });

  return data;
}

// Helper to get nested values
export function getNestedValue(obj: any, key: string): any {
  return key.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
}

// Helper to set nested values
export function setNestedValue(obj: any, key: string, value: any): void {
  const keys = key.split(".");
  const lastKey = keys.pop()!;
  const target = keys.reduce((o, k) => (o[k] = o[k] || {}), obj);
  target[lastKey] = value;
}
