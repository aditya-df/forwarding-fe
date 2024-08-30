export class State<T> {
  //singleton pattern
  private static _instance: State<any>;

  //attributes
  loading: boolean;
  success: boolean;
  error: boolean;
  errorData: any;
  data: T[];
  selectedData: T;
  currentPage: number;
  totalData: number;
  totalPages: number;
  page: number;
  limit: number;

  private constructor(
    loading: boolean = false,
    success: boolean = false,
    error: boolean = false,
    errorData: any = null,
    data: T[] = [],
    selectedData: T | undefined = undefined,
    currentPage: number = 1,
    totalData: number = 0,
    totalPages: number = 1,
    page: number = 1,
    limit: number = 10
  ) {
    this.loading = loading;
    this.success = success;
    this.error = error;
    this.errorData = errorData;
    this.data = data;
    this.selectedData = selectedData as T;
    this.currentPage = currentPage;
    this.totalData = totalData;
    this.totalPages = totalPages;
    this.page = page;
    this.limit = limit;
  }

  public static getInstance() {
    return (
      this._instance ||
      (this._instance = new this(
        false,
        false,
        false,
        null,
        [],
        null,
        1,
        0,
        1,
        1,
        10
      ))
    );
  }
}

export class BaseData {
  id?: string;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
