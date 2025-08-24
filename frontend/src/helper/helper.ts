import { cities, discountTypeOptions } from "@/constant";
import { ApiResponseWithArray } from "@/types/api.response.type";
import { BrandType } from "@/types/brand.type";
import { CartItem } from "@/types/cart.type";
import { CategoryType } from "@/types/category.type";
import { ProductTypeAdmin } from "@/types/product.type";
import { PromoCodeUseType } from "@/types/promo.type";
import { SampleCartType } from "@/types/sample.type";

export const getFilterableUrl = (url: string, filters?: unknown) => {
  if (!url) return url;
  if (!filters) return url;
  if (!Object.keys(filters)?.length) return url;

  let queryString = "";
  let isFirst = true;

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== "") {
      queryString += isFirst ? "?" : "&";
      const safeValue =
        typeof value === "object" && value !== null
          ? JSON.stringify(value)
          : value;
      queryString += `${key}=${encodeURIComponent(String(safeValue))}`;
      isFirst = false;
    }
  });

  return url + queryString;
};

export const setLocalStorage = (key: string, value: string) => {
  if (typeof window !== "undefined" && key && value) {
    localStorage.setItem(key, value);
  }
};

export const getLocalStorage = (key: string) => {
  if (typeof window !== "undefined" && key) {
    return localStorage.getItem(key);
  }
};

export const removeLocalStorage = (key: string) => {
  if (typeof window !== "undefined" && key) {
    localStorage.removeItem(key);
  }
};

export const getCssVar = (name: string) => {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
};

export const checkIsEmptyObj = (obj = {}) => {
  return Object.keys(obj)?.length > 0 ? true : false;
};

export const getFormatCategory = (data: ApiResponseWithArray<CategoryType>) => {
  if (data && data?.data?.length === 0) return [];
  return data?.data?.map((item) => ({
    label: item.categoryName,
    value: item.id,
  }));
};

export const getFormatBrand = (data: ApiResponseWithArray<BrandType>) => {
  if (data && data?.data?.length === 0) return [];
  return data?.data?.map((item) => ({ label: item.brandName, value: item.id }));
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const extractTextFromDescription = (description: any): string => {
  try {
    const parsed = JSON.parse(description);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const extractText = (node: any): string => {
      if (node.type === "text") {
        return node.text || "";
      }
      if (node.content && Array.isArray(node.content)) {
        return node.content.map(extractText).join("");
      }
      return "";
    };

    if (parsed.content && Array.isArray(parsed.content)) {
      return parsed.content.map(extractText).join(" ").trim();
    }
    return "No description available";
  } catch {
    return description || "No description available";
  }
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "BTD",
  }).format(amount);
};

export const getStockStatus = (quantity: number) => {
  if (quantity === 0) {
    return { label: "Out of Stock", variant: "destructive" as const };
  } else if (quantity <= 10) {
    return { label: "Low Stock", variant: "secondary" as const };
  } else {
    return { label: "In Stock", variant: "default" as const };
  }
};

export const checkAllDeliveryStatus = (
  products: ApiResponseWithArray<ProductTypeAdmin>
): boolean => {
  if (!products?.data || products.data.length === 0) {
    return false;
  }
  return products.data.every((product) => product.isDelivery);
};

export const getCity = (id: number) => {
  if (!id && typeof id !== "number") return null;

  return cities.find((item) => item.value === id)?.label;
};
export const getDiscountType = (id: number) => {
  if (!id && typeof id !== "number") return null;

  return discountTypeOptions.find((item) => item.value === id)?.label;
};

export const slugify = (text: string): string => {
  const isBangla = (text: string): boolean => {
    const banglaRegex = /[\u0980-\u09FF]/;
    return banglaRegex.test(text);
  };

  const cleanText = text.replace(/['".,!?;:\(\)\[\]{}]/g, "").trim();

  const words = cleanText.split(/\s+/).filter((word) => word.length > 0);

  if (isBangla(cleanText)) return words.join("_");

  return words.map((word) => word.toLowerCase()).join("_");
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getCities = (t: any) => {
  return [
    { label: t("cities.dhaka"), value: 1 },
    { label: t("cities.chittagong"), value: 2 },
    { label: t("cities.rajshahi"), value: 3 },
    { label: t("cities.khulna"), value: 4 },
    { label: t("cities.barishal"), value: 5 },
    { label: t("cities.sylhet"), value: 6 },
    { label: t("cities.rangpur"), value: 7 },
    { label: t("cities.mymensingh"), value: 8 },
  ];
};

export const hasFreeDelivery = (items: CartItem[]): boolean => {
  return items.some((item) => item.isDeliveryFree === true);
};

export const calculateCartTotals = (
  items: CartItem[] = [],
  samples: SampleCartType[] = []
) => {
  let totalPrice = 0;
  let totalDiscount = 0;

  items?.forEach((item) => {
    const price = Number(item?.price) || 0;
    const discountPrice = Number(item?.discountPrice) || price;
    const quantity = Math.max(1, Number(item?.quantity) || 1);

    totalPrice += discountPrice * quantity;
    totalDiscount += (price - discountPrice) * quantity;
  });

  samples?.forEach((sample) => {
    const price = Number(sample?.price) || 0;
    const quantity = Math.max(1, Number(sample?.quantity) || 1);
    totalPrice += price * quantity;
  });

  return {
    totalPrice: Math.max(0, totalPrice),
    totalDiscount: Math.max(0, totalDiscount),
  };
};

export const calculateItemTotal = (item: CartItem): number => {
  const { price, discountPrice, quantity = 1 } = item;
  const effectivePrice =
    discountPrice && discountPrice > 0 ? discountPrice : price;
  return effectivePrice * Math.max(1, quantity);
};

export const calculateFinalTotals = (
  cartItems: CartItem[] = [],
  sampleItems: SampleCartType[] = [],
  coupon: PromoCodeUseType | null = null,
  deliveryFee: number = 0
) => {
  const { totalPrice, totalDiscount } = calculateCartTotals(
    cartItems,
    sampleItems
  );

  const couponDiscount = coupon?.totalDiscount || 0;
  const finalDiscount = totalDiscount + couponDiscount;
  const grandTotal = Math.max(0, totalPrice - couponDiscount + deliveryFee);

  return {
    subtotal: totalPrice,
    itemDiscount: totalDiscount,
    couponDiscount,
    totalDiscount: finalDiscount,
    grandTotal,
  };
};

export const formatDateString = (date: string) => {
  return new Date(date)
    .toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .replace(",", " at");
};

export const filterBrands = (items: BrandType[] = []) => {
  if (!items || items?.length === 0) return [];

  return items?.filter((item) => {
    const hasValidThumbnail =
      item.brandThumbnail !== undefined &&
      item.brandThumbnail !== null &&
      String(item.brandThumbnail).trim() !== "";

    const hasValidVideo =
      item.videoUrl !== undefined &&
      item.videoUrl !== null &&
      String(item.videoUrl).trim() !== "";

    return hasValidThumbnail && hasValidVideo;
  });
};

export const keyToValue = (str: string): string => {
  if (!str) return "";
  return str
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

export const valueToKey = (str: string): string => {
  if (!str) return "";
  return str
    .split(" ")
    .map((word) => word.toLowerCase())
    .join("_");
};

export const getValueToLabel = (
  value: number,
  options: { label: string; value: number }[]
) => {
  const option = options.find((opt) => opt.value === value);
  return option ? option.label : "";
};
export const getLabelToValue = (
  label: string,
  options: { label: string; value: number }[]
) => {
  const option = options.find((opt) => opt.label === label);
  return option ? option.value : 1;
};

export const characterTruncate = (
  text: string,
  length: number = 15
): string => {
  if (typeof text !== "string" || text.length < 15) {
    return text;
  }
  return `${text.slice(0, length)}...`;
};
