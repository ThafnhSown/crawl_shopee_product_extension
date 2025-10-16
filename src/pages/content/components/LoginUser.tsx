import { useState, useEffect } from "react";
import axiosClient from "@api/axiosClient";
import Utils from "@src/utils";
import { ENV } from "@src/constant/env";

const LoginUser = () => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string>("");

  // 🧩 1. Lấy token ban đầu khi component mount
  useEffect(() => {
    chrome.storage.local.get("token", (data) => {
      if (data.token) {
        setToken(data.token);
      }
    });

    // 🧩 2. Lắng nghe sự thay đổi của token trong chrome.storage
    const listener = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string
    ) => {
      if (areaName === "local" && changes.token) {
        const newToken = changes.token.newValue;
        setToken(newToken || "");
      }
    };

    chrome.storage.onChanged.addListener(listener);

    // Cleanup khi component unmount
    return () => {
      chrome.storage.onChanged.removeListener(listener);
    };
  }, []);

  // 🧩 3. Khi token thay đổi => tự động gọi API
  useEffect(() => {
    const fetchUser = async () => {
      if (!token) return;
      try {
        const response = await axiosClient.get("/account/detail", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const { account, result } = response.data;
        if (result === "success") {
          setUser(account);
        } else {
          console.warn("Failed to fetch user data:", response.data);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUser();
  }, [token]); // ✅ Chạy lại khi token thay đổi

  return (
    <div>
      {user ? (
        <div
          className="flex items-center gap-3 p-3 bg-white border rounded-xl shadow-sm w-full hover:shadow-md transition-all cursor-pointer"
          onClick={() => {
            window.open(`${ENV.BASE_URL}/account`, "_blank");
          }}
        >
          <img
            src={Utils.getFullUrl(user?.logo, true, user?.fullname)}
            alt="avatar"
            className="w-10 h-10 rounded-full border"
          />
          <div className="flex flex-col">
            <div className="font-semibold text-gray-800 text-sm">
              {user?.fullname}
            </div>
            {user?.email && (
              <div className="text-xs text-gray-500">{user?.email}</div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col p-3 bg-white border rounded-xl shadow-sm w-100 hover:shadow-md transition-all">
          <span className="text-black">Bạn chưa đăng nhập.</span>
          <span className="text-black">
            Đăng nhập ShopGo{" "}
            <a href={ENV.BASE_URL} target="_blank">
              {" "}
              tại đây
            </a>{" "}
            để sử dụng
          </span>
        </div>
      )}
    </div>
  );
};

export default LoginUser;
