import { createRoot } from "react-dom/client";
import "./style.css";
import Content from "./Content";
import { useState } from "react";
// const div = document.createElement("div");
// div.id = "__root";
// document.body.appendChild(div);

// const rootContainer = document.querySelector("#__root");
// if (!rootContainer) throw new Error("Can't find Content root element");
// const root = createRoot(rootContainer);
// root.render(
//   <div className="absolute bottom-0 left-0 text-lg text-black bg-amber-400 z-50">
//     content script <span className="your-class">loaded</span>
//   </div>
// );
function Widget() {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "20px",
        zIndex: 1000, // cực cao để nổi lên trên
        fontFamily: "sans-serif",
      }}
    >
      {open ? (
        <div
          style={{
            width: "360px",
            height: "480px",
            background: "#1f2937",
            borderRadius: "12px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
            overflow: "hidden",
            color: "white",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              background: "#374151",
              padding: "8px 12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontWeight: "600" }}>ShopGo Extension</span>
            <button
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "18px",
                cursor: "pointer",
              }}
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>
          <div style={{ flex: 1, padding: "10px", overflowY: "auto" }}>
            <Content />
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          style={{
            background: "#2563eb",
            border: "none",
            color: "white",
            borderRadius: "50%",
            width: "60px",
            height: "60px",
            fontSize: "28px",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
          title="Mở ShopGo"
        >
          🛒
        </button>
      )}
    </div>
  );
}

const container = document.createElement("div");
container.id = "shopgo-extension-widget";
document.body.appendChild(container);

const root = createRoot(container);
root.render(<Widget />);

try {
  const token = localStorage.getItem("com.eShip_accessToken");
  const REC7iLP4Q = localStorage.getItem("REC7iLP4Q");
  const _sapid = localStorage.getItem("_sapid");
  const _QPWSDCXHZQA = localStorage.getItem("__WIR_SZ_UNIQ_DC");
  const shopee_webUnique_ccd = localStorage.getItem("shopee_webUnique_ccd");
  // Gửi về background

  chrome.runtime.sendMessage({ type: "LOCALSTORAGE_TOKEN", value: token });
  chrome.runtime.sendMessage({
    type: "REC7iLP4Q",
    value: REC7iLP4Q?.replace(/"/g, ""),
  });
  chrome.runtime.sendMessage({
    type: "_sapid",
    value: _sapid?.replace(/"/g, ""),
  });
  chrome.runtime.sendMessage({
    type: "_QPWSDCXHZQA",
    value: _QPWSDCXHZQA?.replace(/"/g, ""),
  });
  chrome.runtime.sendMessage({
    type: "shopee_webUnique_ccd",
    value: shopee_webUnique_ccd?.replace(/"/g, ""),
  });
} catch (e) {
  console.error(e);
}
