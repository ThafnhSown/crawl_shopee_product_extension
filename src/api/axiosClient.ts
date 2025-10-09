import axios from "axios";
import { ENV } from "@constant/env";
import queryString from "query-string";

const axiosClient = axios.create({
  baseURL: `${ENV.BASE_URL}${ENV.API}`,
  headers: {
    "Content-Type": "application/json",
  },
  paramsSerializer: (params) => queryString.stringify(params),
});

axiosClient.interceptors.request.use((config) => {
  console.log("Request config:", config);
  return config;
});

const updateAxiosAccessToken = (accessToken: string) => {
  if (!accessToken) {
    console.warn("No access token provided, skipping update.");
    return;
  }
  axiosClient.defaults.headers.common[
    "Authorization"
  ] = `Bearer ${accessToken}`;
};

export { updateAxiosAccessToken };

export default axiosClient;
