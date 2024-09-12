import { useEffect, useState } from "react";
import { State } from "@/stores/basemodel";
import { Action } from "@/lib/utils";

export interface Slice<T> extends State<T>, Action<T> {}

function useStoreData<T>(store: Slice<T>) {
  const { data, ...pagination } = store;
  const [customPagination, setCustomPagination] = useState<any>(null);
  const [currentPagination, setCurrentPagination] = useState<
    { [key: string]: any }[]
  >([]);

  const fetchData = (
    store: any,
    pagination: { page: number; limit: number }
  ) => {
    const { page, limit } = pagination;
    store.getList({
      page,
      limit,
      filter: currentPagination.filter((item) => Boolean(item)),
    });
  };

  const loadData = () => {
    fetchData(store, pagination);
  };
  useEffect(() => {
    if (customPagination) {
      setCurrentPagination((prevPagination) => {
        const existingIndex = prevPagination.findIndex(
          (item) => Object.keys(item)[0] === Object.keys(customPagination)[0]
        );

        if (existingIndex !== -1) {
          const updatedPagination = [...prevPagination];
          updatedPagination[existingIndex] = customPagination;
          return updatedPagination;
        } else {
          return [...prevPagination, customPagination];
        }
      });
    }
  }, [customPagination]);

  useEffect(() => {
    pagination.setPage(1);
  }, [pagination.limit]);

  useEffect(() => {
    loadData();
  }, [pagination.limit, pagination.page, currentPagination]);

  return { data, pagination, loadData, customPagination, setCustomPagination };
}

export default useStoreData;
