import React from "react";
import { SiteUtilityProps } from "@/types/settings.type";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { useStoreUpdateSettings } from "@/controllers/admin-settings.controller";
import { Button } from "@/components/ui/button";

export const DeliveryPrice = ({ siteUtility }: SiteUtilityProps) => {
  const { errors, isPending, onSubmitFn, register } =
    useStoreUpdateSettings(siteUtility);

  return (
    <form onSubmit={onSubmitFn}>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Product Delivery Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Inside Dhaka Price (৳)"
                type="number"
                required
                placeholder="e.g. 60.00"
                error={errors.productFeeDhaka?.message}
                {...register("productFeeDhaka", { valueAsNumber: true })}
              />

              <InputField
                label="Outside Dhaka Price (৳)"
                type="number"
                required
                placeholder="e.g. 120.00"
                error={errors.productFeeOutsideDhaka?.message}
                {...register("productFeeOutsideDhaka", { valueAsNumber: true })}
              />
            </div>

            <InputField
              label="Product Delivery Days"
              type="text"
              required
              placeholder="e.g. 3-5 business days"
              error={errors.productDeliveryDays?.message}
              {...register("productDeliveryDays")}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sample Delivery Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Inside Dhaka Sample Fee (৳)"
                type="number"
                required
                placeholder="e.g. 30.00"
                error={errors.sampleFeeDhaka?.message}
                {...register("sampleFeeDhaka", { valueAsNumber: true })}
              />

              <InputField
                label="Outside Dhaka Sample Fee (৳)"
                type="number"
                required
                placeholder="e.g. 60.00"
                error={errors.sampleFeeOutsideDhaka?.message}
                {...register("sampleFeeOutsideDhaka", { valueAsNumber: true })}
              />
            </div>

            <InputField
              label="Sample Delivery Days"
              type="text"
              required
              placeholder="e.g. 2-3 business days"
              error={errors.sampleDeliveryDays?.message}
              {...register("sampleDeliveryDays")}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" isLoading={isPending} disabled={isPending}>
            Submit
          </Button>
        </div>
      </div>
    </form>
  );
};
