"use client";

import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SampleForm } from "./form";
import { useAdminUpdateSample } from "@/controllers/admin-sample.controller";

export const EditSamplePage = () => {
  const {
    images,
    control,
    errors,
    setImages,
    onSubmitFn,
    register,
    isPending,
  } = useAdminUpdateSample();

  return (
    <section className="mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/admin/samples?refresh=true"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-sm text-muted-foreground">Back to sample list</p>
          <h1 className="text-2xl font-semibold">Update Sample</h1>
        </div>
      </div>

      <SampleForm
        errors={errors}
        control={control}
        register={register}
        images={images}
        setImages={setImages}
        onSubmitFn={onSubmitFn}
        isPending={isPending}
      />
    </section>
  );
};
