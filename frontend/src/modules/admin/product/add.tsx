"use client";

import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useAdminStoreProduct } from "@/controllers/admin-product.controller";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ProductForm } from "./form";

export const AddProductPage = () => {
  const {
    images,
    control,
    errors,
    setImages,
    onSubmitFn,
    register,
    isPending,
  } = useAdminStoreProduct();

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/admin/products"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-sm text-gray-600">Back to product list</p>
          <h1 className="text-2xl font-semibold">Add New Product</h1>
        </div>
      </div>

      <ProductForm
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
