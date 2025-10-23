import axiosClient from "@src/api/axiosClient";
import { ENV } from "@src/constant/env";

console.log("background script loaded");
// import { updateAxiosAccessToken } from "@src/api/axiosClient";
chrome.webRequest.onBeforeSendHeaders.addListener(
  (details) => {
    // Only capture item_url and shopee headers for Shopee product requests
    if (
      details?.url?.includes("https://shopee.vn/api/v4/pdp/get_pc?item_id") ||
      details.url?.includes("https://shopee.vn/api/v4/pdp/get_pc_vsku")
    ) {
      chrome.storage.local.set({ item_url: details.url });

      const headers = details.requestHeaders;
      const headerObj: Record<string, string | undefined> = {};
      headers?.forEach((header) => {
        headerObj[header.name.toLowerCase()] = header.value;
      });

      chrome.storage.local.set({ shopee_headers: headerObj });
      return { requestHeaders: details.requestHeaders };
    }
    // Capture ShopGo auth token from seller API requests
    if (
      details?.url?.includes("https://seller.shopgo.app/api/v1/account/detail")
    ) {
      const shopgoHeaders = details.requestHeaders;
      const bearerToken =
        shopgoHeaders?.find((i) => i.name.toLowerCase() === "authorization")
          ?.value || "";
      const token = bearerToken.replace("Bearer ", "");
      // updateAxiosAccessToken(token);
      chrome.storage.local.set({ token });
      return { requestHeaders: details.requestHeaders };
    }

    // Other urls: ignore
    return;
  },
  {
    urls: [
      "https://shopee.vn/api/v4/pdp/*",
      "https://seller.shopgo.app/api/v1/account/*",
    ],
  },
  ["requestHeaders", "extraHeaders"]
);

chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (
      details.method === "POST" &&
      details.url.includes("https://shopee.vn/api/v4/pdp/get_pc_vsku")
    ) {
      if (details.requestBody) {
        const rawPayload = details.requestBody.raw?.[0]?.bytes;
        if (rawPayload) {
          const payload = new TextDecoder("utf-8").decode(rawPayload);
          console.log("Payload:", payload);
          chrome.storage.local.set({ shopee_payload: payload });
          // Nếu payload là JSON, parse nó
          // try {
          //   const parsedPayload = JSON.parse(payload);
          //   console.log("Parsed Payload:", parsedPayload);
          // } catch (error) {
          //   console.error("Failed to parse payload:", error);
          // }
        }
      }
    }
    return {};
  },
  {
    urls: ["https://shopee.vn/api/v4/pdp/*"],
  },
  ["requestBody"]
);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "LOCALSTORAGE_TOKEN") {
    if (!message.value) return;
    chrome.storage.local.set({ token: message.value });

    // updateAxiosAccessToken(message.value || "");
  }
  if (message.type === "REC7iLP4Q") {
    if (!message.value) return;
    chrome.storage.local.set({ REC7iLP4Q: message.value });
  }
  if (message.type === "_sapid") {
    if (!message.value) return;
    chrome.storage.local.set({ _sapid: message.value });
  }
  if (message.type === "shopee_webUnique_ccd") {
    if (!message.value) return;
    chrome.storage.local.set({ shopee_webUnique_ccd: message.value });
  }
  if (message.type === "_QPWSDCXHZQA") {
    if (!message.value) return;
    chrome.storage.local.set({ _QPWSDCXHZQA: message.value });
  }
});

chrome.cookies.getAll({ url: "https://shopee.vn" }, (cookies) => {
  //   console.log('Cookies for shopee.vn:', cookies);
  cookies.forEach((cookie) => {
    chrome.storage.local.set({ [cookie.name]: cookie.value });
  });
});

chrome.cookies.get(
  { url: "https://shopee.vn", name: "SPC_CLIENTID" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("SPC_CLIENTID not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "SPC_IA" },
  function (cookie) {
    if (cookie) {
      // console.log("SPC_IA value:", cookie.value);
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("SPC_IA not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "SPC_CDS_CHAT" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("SPC_CDS_CHAT not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "_gcl_au" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("_gcl_au not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "_gid" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("_gid not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "_ga" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("_ga not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "_ga_4GPP1ZXG63" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("_ga_4GPP1ZXG63 not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "_fbp" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("_fbp not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "csrftoken" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("csrftoken not found");
    }
  }
);
chrome.cookies.get({ url: "https://shopee.vn", name: "ds" }, function (cookie) {
  if (cookie) {
    chrome.storage.local.set({ [cookie.name]: cookie.value });
  } else {
    console.log("ds not found");
  }
});
chrome.cookies.get(
  { url: "https://shopee.vn", name: "_fbc" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("_fbc not found");
    }
  }
);
chrome.cookies.get(
  { url: "https://shopee.vn", name: "_med" },
  function (cookie) {
    if (cookie) {
      chrome.storage.local.set({ [cookie.name]: cookie.value });
    } else {
      console.log("_med not found");
    }
  }
);

const keys = [
  "REC7iLP4Q",
  "_sapid",
  "shopee_webUnique_ccd",
  "_QPWSDCXHZQA",
  "_hjSessionUser_868286",
  "SC_DFP",
  "SPC_CLIENTID",
  "SPC_IA",
  "SPC_CDS_CHAT",
  "_gcl_au",
  "_gid",
  "_ga",
  "_ga_4GPP1ZXG63",
  "_fbp",
  "csrftoken",
  "ds",
  "_fbc",
  "_med",
  "SPC_F",
  "REC_T_ID",
  "SPC_ST",
  "SPC_U",
  "SPC_R_T_ID",
  "SPC_R_T_IV",
  "SPC_T_ID",
  "SPC_T_IV",
  "SPC_SEC_SI",
  "SPC_SI",
  "SPC_EC",
];

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_PRODUCT") {
    // Xử lý logic khi nhận message
    console.log("Fetching product data...");
    (async () => {
      try {
        const url = await new Promise((resolve) => {
          chrome.storage.local.get("item_url", (data) => {
            resolve(data.item_url || "");
          });
        });
        const headers = (await new Promise((resolve) => {
          chrome.storage.local.get("shopee_headers", (data) => {
            resolve(data.shopee_headers || {});
          });
        })) as object;
        const cookie = await new Promise((resolve) => {
          chrome.storage.local.get(keys, (items) => {
            const str = keys
              .filter((key) => items[key])
              .map((key) => `${key}=${items[key] || ""}`)
              .join("; ");
            resolve(str.replace(/"/g, ""));
          });
        });
        const headersSec = {
          "accept-encoding": "gzip, deflate, br, zstd",
          "accept-language":
            "vi-VN,vi;q=0.9,fr-FR;q=0.8,fr;q=0.7,en-US;q=0.6,en;q=0.5",
          "sec-fetch-dest": "empty",
          "sec-fetch-mode": "cors",
          "sec-fetch-site": "same-origin",
          priority: "u=1, i",
          "sec-ch-ua-platform": "macOS",
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua":
            '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
        };
        const totalHeaders = {
          ...headers,
          cookie,
          ...headersSec,
        };

        const shopgoToken = await new Promise((resolve) => {
          chrome.storage.local.get("token", (data) => {
            resolve(data.token || "");
          });
        });

        const shopeePayload = await new Promise((resolve) => {
          chrome.storage.local.get("shopee_payload", (data) => {
            resolve(data.shopee_payload || "");
          });
        });

        if (!url) {
          sendResponse({ result: "failed", error: "No item url" });
          return;
        }

        if (!shopgoToken) {
          sendResponse({ result: "failed", error: "No shopgo token" });
          return;
        }

        const response = await fetch(
          `${ENV.BASE_URL}/api/v1/shopee/fetch-from-extension`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${shopgoToken}`,
            },
            body: JSON.stringify({
              url: url,
              headers: totalHeaders,
              payload: shopeePayload,
            }),
          }
        );

        const data = await response.json();
        const { result } = data;
        if (result == "success") {
          sendResponse(data);
        } else {
          sendResponse({
            result: "failed",
            error: data.reason || "Có lỗi xảy ra, vui lòng thử lại!",
          });
        }
      } catch (error) {
        sendResponse({ result: "failed", error: (error as any)?.message });
      }
    })();
  }

  // Trả về true nếu muốn giữ kết nối để gửi phản hồi không đồng bộ
  return true;
});
