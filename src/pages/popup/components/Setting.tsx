import React, { useState, useEffect } from "react";
import axiosClient from "@src/api/axiosClient";
import Utils from "@src/utils";
import { ENV } from "@src/constant/env";

const Setting = () => {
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
    <div className="">
      {/* Thẻ trạng thái đăng nhập */}
      <div
        className={`p-4 rounded-lg shadow-md max-w-md mx-auto cursor-pointer ${
          user
            ? "bg-green-100 border border-green-400"
            : "bg-red-100 border border-red-400"
        }`}
        onClick={() => window.open(`${ENV.BASE_URL}/account`, "_blank")}
      >
        {user ? (
          <div className="text-center text-green-700 font-semibold">
            ✅ Đã đăng nhập
          </div>
        ) : (
          <div className="text-center text-red-700 font-semibold">
            ❌ Chưa đăng nhập
          </div>
        )}
      </div>

      {/* Thẻ Cài đặt */}
      <div
        className="p-4 bg-blue-100 border border-blue-400 rounded-lg shadow-md max-w-md mx-auto my-3 hover:bg-blue-200 transition cursor-pointer"
        onClick={() => window.open(`${ENV.BASE_URL}/account`, "_blank")}
      >
        <div className="text-center text-blue-700 font-semibold">
          🕹️ Cài đặt
        </div>
      </div>

      {/* Thẻ Chính sách */}
      <div
        className="p-4 bg-yellow-100 border border-yellow-400 rounded-lg shadow-md max-w-md mx-auto hover:bg-yellow-200 transition cursor-pointer"
        onClick={() =>
          window.open(`https://shopgo.app/support/privacy`, "_blank")
        }
      >
        <div className="text-center text-yellow-700 font-semibold">
          📜 Chính sách
        </div>
      </div>

      <div className="text-center text-white mt-4 font-semibold">v.1.4.0</div>
    </div>
  );
};

export default Setting;
