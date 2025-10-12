import { ENV } from "@src/constant/env";
import { ShopeeProductType } from "@src/constant/types";
import { useEffect, useState } from "react";
// import { Box, ShoppingCart } from "lucide-react"; // icon minh họa

const Product = () => {
  const [currentProduct, setCurrentProduct] = useState<ShopeeProductType>();
  const [savedProducts, setSavedProducts] = useState<ShopeeProductType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const checkValidUrl = (url: string) => {
    const regex = /^https:\/\/shopee\.vn\/(.+)-i\.(\d+)\.(\d+)(\?.*)?$/;
    return regex.test(url);
  };

  const getProductInfo = (url: string) => {
    const regex = /^https:\/\/shopee\.vn\/(.+)-i\.(\d+)\.(\d+)(\?.*)?$/;
    const match = url.match(regex);

    if (match) {
      const rawName = match[1];
      const shopId = parseInt(match[2], 10);
      const itemId = parseInt(match[3], 10);
      const name = decodeURIComponent(rawName.replace(/-/g, " "));
      return { name, shopId, itemId };
    }
    return null;
  };

  const handleSaveProduct = () => {
    if (loading) return;

    const url = window.location.href;
    if (!checkValidUrl(url)) {
      setError("Không phải trang sản phẩm Shopee hợp lệ!");
      return;
    }

    setLoading(true);

    chrome.runtime.sendMessage(
      {
        type: "GET_PRODUCT",
        payload: { message: "Fetch product data" },
      },
      (response) => {
        console.log("Response from background:", response);
        const { result, itemId, shopId, name, productId, error } = response;
        if (result === "success") {
          setError("");
          chrome.storage.local.get("saved_product", (data) => {
            const savedProduct =
              (data.saved_product as ShopeeProductType[]) || [];
            chrome.storage.local.set({
              saved_product: [
                ...savedProduct.filter((p) => p.itemId != itemId),
                { itemId, shopId, name, productId },
              ],
            });
            setSavedProducts([
              ...savedProduct.filter((p) => p.itemId != itemId),
              { itemId, shopId, name, productId },
            ]);
          });
        } else {
          console.error("Failed to fetch product data");
          setError(error || "Có lỗi xảy ra, vui lòng thử lại!");
        }
        setLoading(false);
      }
    );
  };

  useEffect(() => {
    const currentUrl = window.location.href;
    const productInfo = currentUrl ? getProductInfo(currentUrl) : null;
    if (productInfo) setCurrentProduct(productInfo);

    chrome.storage.local.get("saved_product", (data) => {
      if (data.saved_product)
        setSavedProducts(data.saved_product as ShopeeProductType[]);
    });
  }, [window]);

  return (
    <div className="p-4 bg-gray-900 rounded-xl text-white font-sans shadow-lg">
      {/* Current Product */}
      {/* 
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          Current Product
        </h2>
        <div className="bg-gray-800 p-3 rounded-md text-sm truncate">
          {currentProduct?.name || "No product detected"}
        </div>
      </div> */}

      {/* Action Button */}
      <div className="mb-4">
        <button
          id="callApi"
          className={`w-full px-4 py-2 rounded-lg font-medium text-white text-sm transition-colors ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#FF7B00] hover:bg-[#FF7B00]"
          }`}
          onClick={handleSaveProduct}
          disabled={loading}
        >
          {loading ? "Đang tải..." : "Lưu thông tin"}
        </button>
        {error?.length && !loading ? (
          <span className="block mt-2 text-sm text-red-500 font-medium">
            {error}
          </span>
        ) : null}
      </div>

      {/* Saved Products List */}
      {savedProducts.length > 0 && (
        <div className="max-h-60 overflow-y-auto">
          <h3 className="text-md font-semibold mb-2">Sản phẩm đã lưu</h3>
          <ul className="space-y-2">
            {savedProducts.map((product) => (
              <li
                key={product.itemId}
                className="flex items-center gap-2 bg-gray-800 p-2 rounded-md hover:bg-gray-700 transition-colors"
                onClick={() => {
                  window.open(
                    `${ENV.BASE_URL}/product/edit/${product.productId}`,
                    "_blank"
                  );
                }}
              >
                {/* <Box size={20} className="text-gray-400" /> */}
                <div className="flex-1 truncate text-sm">
                  {product.name} <br />
                  <span className="text-xs text-gray-400">
                    Shop ID: {product.shopId}, Item ID: {product.itemId}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Product;
