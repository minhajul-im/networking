interface City {
  label: string;
  value: number;
}

export const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const cities: City[] = [
  { label: "Dhaka", value: 1 },
  { label: "Chittagong", value: 2 },
  { label: "Rajshahi", value: 3 },
  { label: "Khulna", value: 4 },
  { label: "Barishal", value: 5 },
  { label: "Sylhet", value: 6 },
  { label: "Rangpur", value: 7 },
  { label: "Mymensingh", value: 8 },
];

interface DiscountType {
  value: number;
  label: string;
}

export const discountTypeOptions: DiscountType[] = [
  { value: 1, label: "Flat Amount" },
  { value: 2, label: "Percentage" },
];

export const RETURN_POLICY = "return_policy";
export const TERMS_AND_CONDITIONS = "terms_and_conditions";
export const PRIVACY_POLICY = "privacy_policy";

export const CONTENT_TYPES = [
  RETURN_POLICY,
  TERMS_AND_CONDITIONS,
  PRIVACY_POLICY,
] as const;

export const FRONT_STORE_NAME = process.env.NEXT_PUBLIC_FRONT_STORE_NAME;
export const DOMAIN_NAME = process.env.NEXT_PUBLIC_DOMAIN_NAME;

export const typeOptions = [
  { label: "Retailer", value: 1 },
  { label: "Wholesaler", value: 2 },
  { label: "Distributor", value: 3 },
];

export const statusOptions = [
  { label: "Pending", value: 1 },
  { label: "Active", value: 2 },
  { label: "Inactive", value: 3 },
];
