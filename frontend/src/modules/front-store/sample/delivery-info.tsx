import React from "react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Gift, PackageCheck, Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useConfig } from "@/layouts/front-store/provider/config";

export const DeliveryInfo = () => {
  const t = useTranslations("DeliveryInfo");

  const { config } = useConfig();

  return (
    <div>
      <div className="my-4 flex flex-wrap gap-3">
        <span className="inline-flex items-center px-2 md:px-4 py-2 font-semibold text-sm rounded-lg bg-red-50 text-red-600 border border-red-200">
          <Gift className="w-4 h-4 text-red-600 mr-2" />
          {t("free_sample")}
        </span>
        <span className="inline-flex items-center px-3 md:px-4 py-0 md:py-2 text-xs md:text-sm font-medium rounded-lg bg-green-50 text-green-600 border border-green-200">
          <PackageCheck className="w-3 h-3 md:w-4 md:h-4 text-green-600 mr-2" />
          {t("delivery_charge")}
        </span>
      </div>
      <Card className={cn("bg-gray-50 p-4 gap-2")}>
        <CardHeader className="-mb-2">
          <CardTitle className="flex gap-2 items-center">
            <Truck className="w-6 h-6" />
            {t("title")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <ChargeFee
            title={t("inside_dhaka")}
            amount={config?.productFeeDhaka as number}
            info={t("delivery_time", {
              day: config?.sampleDeliveryDays as string,
            })}
          />
          <ChargeFee
            title={t("outside_dhaka")}
            amount={config?.productFeeOutsideDhaka as number}
            info={t("delivery_time", {
              day: config?.sampleDeliveryDays as string,
            })}
          />
        </CardContent>
      </Card>
    </div>
  );
};

interface Props {
  title: string;
  amount: number;
  info: string;
}

const ChargeFee = ({ title, amount, info }: Props) => {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle2 className="w-5 h-5 text-green-500" />
      <div>
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium">{title}</p>
          <Badge variant="outline" className="bg-red-100 text-red-600">
            {`৳ ${amount}`}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">{info}</p>
      </div>
    </div>
  );
};
