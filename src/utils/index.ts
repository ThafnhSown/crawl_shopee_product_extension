import { ENV } from "@src/constant/env";

const Utils = {
  getFullUrl: (url: string, isAvatar = false, username = "user") => {
    return "https://ui-avatars.com/api/?name=" + encodeURIComponent(username);
    if (url && !url.startsWith("http") && !url.startsWith("blob")) {
      return `${ENV.BASE_URL}${encodeURI(url)}`;
    } else if (!url && isAvatar) {
      "https://ui-avatars.com/api/?name=" + encodeURIComponent(username);
    } else if (!url && !isAvatar) {
      return "";
    }
    return encodeURI(url);
  },
};

export default Utils;
