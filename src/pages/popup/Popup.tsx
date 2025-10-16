import React from "react";
import ShopGo from "./components/ShopGo";
import Setting from "./components/Setting";

export default function Popup() {
  return (
    <div className="h-fit p-3 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 flex flex-col overflow-hidden">
      {/* Header: User */}
      <ShopGo />
      <Setting />
    </div>
  );
}
