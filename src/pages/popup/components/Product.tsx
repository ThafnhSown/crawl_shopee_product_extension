import { ShopeeProductType } from "@src/constant/types";
import { useEffect, useState } from "react";
// import { Box, ShoppingCart } from "lucide-react"; // icon minh họa

const Product = () => {
  const [currentProduct, setCurrentProduct] = useState<ShopeeProductType>();
  const [savedProducts, setSavedProducts] = useState<ShopeeProductType[]>([]);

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

  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const currentUrl = tabs[0]?.url;
      const productInfo = currentUrl ? getProductInfo(currentUrl) : null;
      if (productInfo) setCurrentProduct(productInfo);
    });

    chrome.storage.local.get("saved_product", (data) => {
      if (data.saved_product)
        setSavedProducts(data.saved_product as ShopeeProductType[]);
    });
  }, []);

  return (
    <div className="w-80 p-4 bg-gray-900 rounded-xl text-white font-sans shadow-lg">
      {/* Current Product */}
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          {/* <ShoppingCart size={20} /> */}
          Current Product
        </h2>
        <div className="bg-gray-800 p-3 rounded-md text-sm truncate">
          {currentProduct?.name || "No product detected"}
        </div>
      </div>

      {/* Action Button */}
      <div className="mb-4">
        <button
          id="callApi"
          className="w-full bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-2 rounded-md font-medium text-white text-sm"
          onClick={() => {
            chrome.runtime.sendMessage(
              {
                type: "GET_PRODUCT",
                payload: { message: "Fetch product data" },
              },
              (response) => {
                const { result, itemId, shopId, name } = response;
                if (result == "success") {
                  chrome.storage.local.get("saved_product", (data) => {
                    const savedProduct =
                      (data.saved_product as ShopeeProductType[]) || [];
                    chrome.storage.local.set({
                      saved_product: [
                        ...savedProduct.filter((p) => p.itemId != itemId),
                        { itemId, shopId, name },
                      ],
                    });
                    setSavedProducts([
                      ...savedProduct.filter((p) => p.itemId != itemId),
                      { itemId, shopId, name },
                    ]);
                  });
                }
                console.log("Response from background:", response);
              }
            );
          }}
        >
          Save Product
        </button>
      </div>

      {/* Saved Products List */}
      {savedProducts.length > 0 && (
        <div className="max-h-48 overflow-y-auto">
          <h3 className="text-md font-semibold mb-2">Saved Products</h3>
          <ul className="space-y-2">
            {savedProducts.map((product) => (
              <li
                key={product.itemId}
                className="flex items-center gap-2 bg-gray-800 p-2 rounded-md hover:bg-gray-700 transition-colors"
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
