"use client";

import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SampleForm } from "./form";
import { useAdminStoreSample } from "@/controllers/admin-sample.controller";

export const AddSamplePage = () => {
  const {
    images,
    control,
    errors,
    setImages,
    onSubmitFn,
    register,
    isPending,
  } = useAdminStoreSample();

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/admin/samples?refresh=true"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-sm text-gray-600">Back to sample list</p>
          <h1 className="text-2xl font-semibold">Add New sample</h1>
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
