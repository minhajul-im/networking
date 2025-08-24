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
      message: "errors.product_id_or_sample_id",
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
        { message: "errors.invalid_bkash" }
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
        { message: "errors.txn_invalid" }
      ),
    totalDiscount: z.number().nonnegative().nullable().optional(),
    couponDiscount: z.number().nonnegative().nullable().optional(),
    paymentStatus: z.string().nullable().optional(),
    deliveryFee: z.number().nonnegative().nullable().optional(),
    deliveryStatus: z.string().nullable().optional(),
    orderStatus: z.string().nullable().optional(),
    orderItems: z.array(OrderItemSchema).min(1, "errors.empty_cart"),
  })
  .refine(
    (data) => {
      if (data.paymentType === "bkash") {
        return !!data.paymentNumber && !!data.transactionId;
      }
      return true;
    },
    {
      message: "errors.for_bkash_payment",
      path: ["paymentNumber", "transactionId"],
    }
  );

export type OrderSchemaType = z.infer<typeof OrderSchema>;

export const BDPaymentSchema = z.object({
  paymentNumber: z
    .string()
    .transform((val) => val.trim())
    .superRefine((val, ctx) => {
      if (!val) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "errors.bkash_required",
        });
        return;
      }
      if (val.startsWith("+880")) {
        if (!/^\+8801[3-9]\d{8}$/.test(val)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "errors.invalid_bkash",
          });
        }
        return;
      }

      if (!/^01[3-9]\d{8}$/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "errors.invalid_bkash",
        });
      }
    }),
  transactionId: z
    .string()
    .transform((val) => val.trim().toUpperCase())
    .superRefine((val, ctx) => {
      if (!val) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "errors.txn_required",
        });
        return;
      }

      if (val.length < 10 || val.length > 12) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "errors.txn_length",
        });
        return;
      }

      if (!/^[A-Z0-9]+$/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "errors.txn_invalid",
        });
      }
    }),
});

export type BDPaymentSchemaType = z.infer<typeof BDPaymentSchema>;
