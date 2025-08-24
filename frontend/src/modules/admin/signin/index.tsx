"use client";

import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { useAdminSignIn } from "@/controllers/admin-auth.controller";
import { InputField } from "@/components/common/input-field";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const AdminSigninPage = () => {
  const { register, isPending, errors, handleSubmit, onSubmitFn } =
    useAdminSignIn();

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card className="overflow-hidden">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form onSubmit={handleSubmit(onSubmitFn)} className="p-2 md:p-4">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <Link href="/">
                  <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground">
                    F
                  </div>
                </Link>
                <h1 className="text-2xl font-bold">Welcome back</h1>
                <p className="text-balance text-muted-foreground">
                  Login to your Acme Inc account
                </p>
              </div>
              <InputField
                label="Email"
                type="email"
                required={true}
                placeholder="Enter Email"
                error={errors.email?.message}
                {...register("email")}
              />
              <InputField
                label="Password"
                type="password"
                required={true}
                placeholder="Enter Password"
                error={errors.password?.message}
                {...register("password")}>
                <div className="flex items-center gap-2">
                  <Link
                    href="/admin/forgot-password"
                    className="text-sm underline-offset-2 hover:underline">
                    Forgot your password?
                  </Link>
                </div>
              </InputField>

              <Button type="submit" isLoading={isPending} disabled={isPending}>
                Sign in
              </Button>
            </div>
          </form>

          <div className="relative hidden md:block bg-muted md:m-4">
            <Image
              fill
              src="/admin-signin.jpg"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
};
