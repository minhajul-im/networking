import React from "react";
import { SiteUtilityProps } from "@/types/settings.type";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { useStoreUpdateSettings } from "@/controllers/admin-settings.controller";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const FooterTab = ({ siteUtility }: SiteUtilityProps) => {
  const { errors, isPending, onSubmitFn, register } =
    useStoreUpdateSettings(siteUtility);

  return (
    <form onSubmit={onSubmitFn}>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Footer Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <InputField
                label="Copyright Text"
                type="text"
                required
                placeholder="e.g. Your Company"
                error={errors.copyRightText?.message}
                {...register("copyRightText")}
              />
            </div>

            <div className="space-y-4">
              <Textarea
                required
                label="Footer Description"
                placeholder="Enter footer description text..."
                error={errors.footerDescription?.message}
                {...register("footerDescription")}
                rows={4}
              />

              <Textarea
                required
                label="Marquee Text"
                placeholder="Enter scrolling marquee text..."
                error={errors.marqueeText?.message}
                {...register("marqueeText")}
                rows={3}
              />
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
