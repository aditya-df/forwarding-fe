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
  offset: number;
  limit: number;

  private constructor(
    loading: boolean = false,
    success: boolean = false,
    error: boolean = false,
    errorData: any = null,
    data: T[] = [],
    selectedData: T | undefined = undefined,
    offset: number = 0,
    limit: number = 10
  ) {
    this.loading = loading;
    this.success = success;
    this.error = error;
    this.errorData = errorData;
    this.data = data;
    this.selectedData = selectedData as T;
    this.offset = offset;
    this.limit = limit;
  }

  public static getInstance() {
    return (
      this._instance ||
      (this._instance = new this(false, false, false, null, [], null, 0, 10))
    );
  }
}
