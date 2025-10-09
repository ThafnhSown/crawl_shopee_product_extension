export type HTTPHeader = {
  name: string;
  value: string;
};

export type DetailURLType = {
  url: string;
  requestHeaders: HTTPHeader[];
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  type:
    | "main_frame"
    | "sub_frame"
    | "stylesheet"
    | "script"
    | "image"
    | "object"
    | "xmlhttprequest"
    | "other";
};

export type ShopeeProductType = {
  name: string;
  itemId: number;
  shopId: number;
  productId?: number;
};
