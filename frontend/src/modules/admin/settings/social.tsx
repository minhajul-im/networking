import React from "react";
import { SiteUtilityProps } from "@/types/settings.type";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { useStoreUpdateSettings } from "@/controllers/admin-settings.controller";
import { Button } from "@/components/ui/button";

export const SocialSettings = ({ siteUtility }: SiteUtilityProps) => {
  const { errors, isPending, onSubmitFn, register } =
    useStoreUpdateSettings(siteUtility);

  return (
    <form onSubmit={onSubmitFn}>
      <Card>
        <CardHeader>
          <CardTitle>Social Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4">
            <InputField
              label="Facebook URL"
              type="url"
              placeholder="https://facebook.com/yourpage"
              error={errors.facebook?.message}
              {...register("facebook")}
            />
            <InputField
              label="Twitter URL"
              type="url"
              placeholder="https://twitter.com/yourhandle"
              error={errors.twitter?.message}
              {...register("twitter")}
            />
            <InputField
              label="Instagram URL"
              type="url"
              placeholder="https://instagram.com/yourprofile"
              error={errors.instagram?.message}
              {...register("instagram")}
            />
            <InputField
              label="YouTube URL"
              type="url"
              placeholder="https://youtube.com/yourchannel"
              error={errors.youtube?.message}
              {...register("youtube")}
            />
            <InputField
              label="LinkedIn URL"
              type="url"
              placeholder="https://linkedin.com/yourcompany"
              error={errors.linkedin?.message}
              {...register("linkedin")}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button
            isLoading={isPending}
            disabled={isPending}
            type="submit"
            className="w-full md:w-auto">
            Submit
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
};
