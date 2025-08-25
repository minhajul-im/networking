"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { Button } from "@/components/ui/button";
import { useAdminUpdateProfile } from "@/controllers/admin-profile.controller";

export const AdminProfilePage = () => {
  const { errors, onSubmitFn, register, isPending } = useAdminUpdateProfile();

  return (
    <Card>
      <form onSubmit={onSubmitFn}>
        <div className="space-y-6">
          <CardHeader>
            <CardTitle>Profile settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <InputField
                label="Name"
                type="text"
                placeholder="e.g. Your Name"
                error={errors.name?.message}
                {...register("name")}
              />
            </div>
            <div>
              <InputField
                label="Email"
                placeholder="Enter email address..."
                error={errors.email?.message}
                {...register("email")}
              />
            </div>
            <div>
              <InputField
                label="Current Password"
                type="password"
                placeholder="Enter Current Password..."
                error={errors.currentPassword?.message}
                {...register("currentPassword")}
              />
            </div>
            <div>
              <InputField
                type="password"
                label="New Password"
                placeholder="Enter New Password..."
                error={errors.newPassword?.message}
                {...register("newPassword")}
              />
            </div>
          </CardContent>

          <div className="flex justify-end">
            <Button type="submit" isLoading={isPending} disabled={isPending}>
              Submit
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
};
