import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useTranslations } from "next-intl";
import { BDPaymentType } from "@/types/checkout.type";

interface Props {
  paymentDetails: BDPaymentType;
  onChangeFn: (paymentDetails: BDPaymentType) => void;
}

export const PaymentFormFields = ({ paymentDetails, onChangeFn }: Props) => {
  const t = useTranslations("Payment");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChangeFn({
      ...paymentDetails,
      [name]: value,
    });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 ">
      <div className="w-full">
        <div className="flex items-center gap-1">
          <Label htmlFor="paymentNumber">
            {t("methods.bkash.fields.payment_number")}
          </Label>
          <span className="text-red-500">*</span>
        </div>

        <Input
          required
          value={paymentDetails.paymentNumber}
          onChange={handleChange}
          id="paymentNumber"
          name="paymentNumber"
          placeholder={t("methods.bkash.placeholders.payment_number")}
          className={cn(
            "mt-1 focus:outline-none focus:ring-[1px] focus:ring-primary transition"
          )}
        />
      </div>
      <div className="w-full">
        <div className="flex items-center gap-1">
          <Label htmlFor="transactionId">
            {t("methods.bkash.fields.transaction_id")}
          </Label>
          <span className="text-red-500">*</span>
        </div>

        <Input
          required
          value={paymentDetails.transactionId}
          onChange={handleChange}
          id="transactionId"
          name="transactionId"
          placeholder={t("methods.bkash.placeholders.transaction_id")}
          className={cn(
            "mt-1 focus:outline-none focus:ring-[1px] focus:ring-primary transition"
          )}
        />
      </div>
    </div>
  );
};
