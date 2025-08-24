import React from "react";
import { SiteUtilityProps } from "@/types/settings.type";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { useStoreUpdateSettings } from "@/controllers/admin-settings.controller";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const SiteUtility = ({ siteUtility }: SiteUtilityProps) => {
  const { errors, isPending, onSubmitFn, register } =
    useStoreUpdateSettings(siteUtility);

  return (
    <form onSubmit={onSubmitFn}>
      <Card>
        <CardHeader>
          <CardTitle>Basic Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <InputField
                label="Site Name"
                type="text"
                required
                placeholder="Enter your site name"
                error={errors.siteName?.message}
                {...register("siteName")}
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Admin Dashboard Name"
                type="text"
                required
                placeholder="Enter admin dashboard name"
                error={errors.adminDashboardName?.message}
                {...register("adminDashboardName")}
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <InputField
                label="Site Email"
                type="email"
                required
                placeholder="your@email.com"
                error={errors.email?.message}
                {...register("email")}
              />
            </div>
            <div className="flex-1">
              <InputField
                label="Site Phone"
                type="tel"
                required
                placeholder="+880 1XXX-XXXXXX"
                error={errors.phone?.message}
                {...register("phone")}
              />
            </div>
          </div>
          <div className="flex-1">
            <InputField
              label="Front Store Url"
              type="text"
              required
              placeholder="https://example.com"
              error={errors.siteUrl?.message}
              {...register("siteUrl")}
            />
          </div>

          <div className="flex-1">
            <Textarea
              label="Site Location"
              required
              placeholder="Full business address"
              error={errors.location?.message}
              {...register("location")}
            />
          </div>
        </CardContent>
        <div className="flex justify-end gap-3 ">
          <Button isLoading={isPending} disabled={isPending} type="submit">
            Submit
          </Button>
        </div>
      </Card>
    </form>
  );
};
