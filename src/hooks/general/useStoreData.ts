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
    if (customPagination && Object.keys(customPagination).length > 0) {
      const customPaginationArray = Object.keys(customPagination).map(
        (key) => ({
          [key]: customPagination[key],
        })
      );

      setCurrentPagination((prevPagination) => {
        const existingIndexes = customPaginationArray.map((item) =>
          prevPagination.findIndex(
            (prevItem) => Object.keys(prevItem)[0] === Object.keys(item)[0]
          )
        );

        const updatedPagination = [...prevPagination];

        customPaginationArray.forEach((item, index) => {
          if (existingIndexes[index] !== -1) {
            updatedPagination[existingIndexes[index]] = item;
          } else {
            updatedPagination.push(item);
          }
        });

        return updatedPagination;
      });
    } else {
      setCurrentPagination([]);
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
