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
