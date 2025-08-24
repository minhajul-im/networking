import React from "react";
import { SiteUtilityProps } from "@/types/settings.type";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useStoreUpdateSettings } from "@/controllers/admin-settings.controller";
import { Button } from "@/components/ui/button";
import { Controller } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { InputField } from "@/components/common/input-field";

export const FrontStore = ({ siteUtility }: SiteUtilityProps) => {
  const { errors, isPending, control, onSubmitFn, register } =
    useStoreUpdateSettings(siteUtility);

  return (
    <form onSubmit={onSubmitFn}>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Front Store Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex-1">
              <InputField
                label="Bkash Number"
                type="text"
                required
                placeholder="e.g. 01XXX-XXXXXX"
                error={errors.bkashNumber?.message}
                {...register("bkashNumber")}
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Facebook Pixel ID"
                type="text"
                required
                placeholder="e.g. XXX-XXXXXX"
                error={errors.facebookAdsId?.message}
                {...register("facebookAdsId")}
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Google Ads ID"
                type="text"
                required
                placeholder="e.g. XXX-XXXXXX"
                error={errors.googleAdsId?.message}
                {...register("googleAdsId")}
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Gogle Analytics ID"
                type="text"
                required
                placeholder="e.g. XXX-XXXXXX"
                error={errors.googleAnalyticsId?.message}
                {...register("googleAnalyticsId")}
              />
            </div>
            <div className="flex items-center gap-3 my-2">
              <Controller
                name="isActiveSample"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    id="isActiveSample"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
              <Label htmlFor="isActiveSample">
                Are you want to show sample?
              </Label>
            </div>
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
