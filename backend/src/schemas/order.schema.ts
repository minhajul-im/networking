import { z } from "zod";

export const OrderItemSchema = z
  .object({
    productId: z.number().int().positive().nullable().optional(),
    sampleId: z.number().int().positive().nullable().optional(),
    quantity: z.number().int().positive(),
    priceAtPurchase: z.number().nonnegative(),
    itemType: z.enum(["PRODUCT", "SAMPLE"]),
  })
  .refine(
    (data) => {
      return (
        (data.productId !== null && data.sampleId === null) ||
        (data.productId === null && data.sampleId !== null)
      );
    },
    {
      message: "Exactly one of productId or sampleId must be provided",
      path: ["productId", "sampleId"],
    }
  );

export type OrderItemSchemaType = z.infer<typeof OrderItemSchema>;

export const OrderSchema = z
  .object({
    shippingAddressId: z.number().int().positive().nullable().optional(),
    promoCodeId: z.number().int().positive().nullable().optional(),
    totalAmount: z.number().nonnegative(),
    paymentType: z.enum(["cod", "bkash"] as const),
    paymentNumber: z
      .string()
      .trim()
      .nullable()
      .optional()
      .refine(
        (val) => {
          if (!val) return true;
          return /^\+8801[3-9]\d{8}$/.test(val) || /^01[3-9]\d{8}$/.test(val);
        },
        { message: "bKash number. Use +8801XXXXXXXXX or 01XXXXXXXXX" }
      ),
    transactionId: z
      .string()
      .trim()
      .toUpperCase()
      .nullable()
      .optional()
      .refine(
        (val) => {
          if (!val) return true;
          return (
            val.length >= 10 && val.length <= 12 && /^[A-Z0-9]+$/.test(val)
          );
        },
        { message: "Transaction ID must be 10-12 alphanumeric characters" }
      ),
    totalDiscount: z.number().nonnegative().nullable().optional(),
    couponDiscount: z.number().nonnegative().nullable().optional(),
    paymentStatus: z.string().nullable().optional(),
    deliveryFee: z.number().nonnegative().nullable().optional(),
    deliveryStatus: z.string().nullable().optional(),
    orderStatus: z.string().nullable().optional(),
    orderItems: z
      .array(OrderItemSchema)
      .min(1, "At least one order item is required"),
  })
  .refine(
    (data) => {
      if (data.paymentType === "bkash") {
        return !!data.paymentNumber && !!data.transactionId;
      }
      return true;
    },
    {
      message:
        "paymentNumber and transactionId are required for bKash payments",
      path: ["paymentNumber", "transactionId"],
    }
  );

export type OrderSchemaType = z.infer<typeof OrderSchema>;

export const OrderFilterSchema = z.object({
  text: z.string().optional(),
  date: z
    .string()
    .refine((val) => !val || !isNaN(Date.parse(val)), {
      message: "Invalid date, must be a valid ISO date string",
    })
    .optional(),
  page: z.coerce.number().int().min(1).optional().default(1),
  perPage: z.coerce.number().int().min(1).max(100).optional().default(2),
});

export type OrderFilterType = z.infer<typeof OrderFilterSchema>;

export const OrderUpdateSchema = z.object({
  paymentStatus: z.string().nullable().optional(),
  deliveryStatus: z.string().nullable().optional(),
  orderStatus: z.string().nullable().optional(),
});

export type OrderUpdateType = z.infer<typeof OrderUpdateSchema>;
