import { ENV } from "@src/constant/env";
import React from "react";

const ShopGo = () => {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg shadow-lg">
      <img
        src={ENV.LOGO_URL}
        alt="logo"
        className="w-16 h-16 rounded-full border-2 border-white shadow-md"
      />
      <div className="flex flex-col text-white">
        <h3 className="text-lg font-bold">ShopGo</h3>
        <span className="text-sm text-gray-300">
          Giải pháp bán hàng đa kênh toàn diện
        </span>
      </div>
    </div>
  );
};

export default ShopGo;
