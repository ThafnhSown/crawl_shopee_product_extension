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

  const handleDeleteProduct = (itemId: number) => {
    chrome.storage.local.get("saved_product", (data) => {
      if (data.saved_product) {
        const filteredProducts = (
          data.saved_product as ShopeeProductType[]
        ).filter((p) => p?.itemId != itemId);
        setSavedProducts(filteredProducts as ShopeeProductType[]);
        chrome.storage.local.set({ saved_product: filteredProducts });
      }
    });
  };

  useEffect(() => {
    const updateProductInfo = () => {
      const currentUrl = window.location.href;
      const productInfo = currentUrl ? getProductInfo(currentUrl) : null;
      productInfo
        ? setCurrentProduct(productInfo)
        : setCurrentProduct(undefined);
    };

    updateProductInfo();

    // Theo dõi URL thay đổi (khi user chuyển sản phẩm khác)
    let lastUrl = window.location.href;
    const observer = new MutationObserver(() => {
      const currentUrl = window.location.href;
      if (currentUrl !== lastUrl) {
        lastUrl = currentUrl;
        updateProductInfo();
      }
    });

    observer.observe(document, { subtree: true, childList: true });

    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    chrome.storage.local.get("saved_product", (data) => {
      if (data.saved_product)
        setSavedProducts(data.saved_product as ShopeeProductType[]);
    });
  }, []);

  return (
    <div className="p-4 bg-gray-900 rounded-xl text-white font-sans shadow-lg">
      {/* Current Product */}

      <div className="mb-4">
        <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
          Sản phẩm hiện tại
        </h4>
        <div className="bg-gray-800 p-3 rounded-md text-sm truncate">
          {currentProduct?.name || "Sản phẩm không hợp lệ"}
        </div>
      </div>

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
      <h3 className="text-md font-semibold mb-2">Sản phẩm đã lưu</h3>
      {/* Saved Products List */}
      <div className="max-h-60 w-full overflow-auto">
        <div className="space-y-2 w-full">
          {savedProducts.map((product) => (
            <div className="flex items-center gap-4 bg-gray-800 p-3 rounded-md hover:bg-gray-700 transition-colors">
              <div
                className="flex-1 truncate text-sm text-white cursor-pointer"
                onClick={() => {
                  window.open(
                    `${ENV.BASE_URL}/product/edit/${product.productId}`,
                    "_blank"
                  );
                }}
              >
                <span className="font-medium">{product.name}</span>
                <br />
                <span className="text-xs text-gray-400">
                  Shop ID: {product.shopId}, Item ID: {product.itemId}
                </span>
              </div>
              <button
                className="text-white bg-transparent rounded-full cursor-pointer items-center z-10 hover:bg-red-500 p-2"
                onClick={() => handleDeleteProduct(product.itemId)}
              >
                <svg
                  className="w-4 h-4 text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
