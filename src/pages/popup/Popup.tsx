import React from "react";
import LoginUser from "./components/LoginUser";
import Product from "./components/Product";

export default function Popup() {
  return (
    <div className="w-[800px] h-[500px] p-3 bg-gray-800 flex flex-col overflow-hidden rounded-lg">
      {/* Header: User */}
      <div className="mb-3 flex-shrink-0">
        <LoginUser />
      </div>

      {/* Content: Product list */}
      <div className="flex-1 overflow-y-auto">
        <Product />
      </div>
    </div>
  );
}
