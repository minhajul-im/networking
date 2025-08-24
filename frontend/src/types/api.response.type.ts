interface BaseApiResponse {
  code: number;
  status: boolean;
  message: string;
}

export type ApiResponseSuccess = BaseApiResponse;

export interface ApiResponseWithObject<T> extends BaseApiResponse {
  data: T;
}

export interface ApiResponseWithArray<T> extends BaseApiResponse {
  data: T[];
}
