import { useEffect, useState } from "react";
import { State } from "@/stores/basemodel";
import { Action } from "@/lib/utils";

export interface Slice<T> extends State<T>, Action<T> {}

function useStoreData<T>(store: Slice<T>) {
  const { data, ...pagination } = store;
  const [customPagination, setCustomPagination] = useState<any>(null);

  const fetchData = (
    store: any,
    pagination: { page: number; limit: number }
  ) => {
    const { page, limit } = pagination;
    store.getList({ page, limit, ...customPagination });
  };

  const loadData = () => {
    fetchData(store, pagination);
  };

  useEffect(() => {
    pagination.setPage(1);
  }, [pagination.limit]);

  useEffect(() => {
    loadData();
  }, [pagination.limit, pagination.page, customPagination]);

  return { data, pagination, loadData, customPagination, setCustomPagination };
}

export default useStoreData;
