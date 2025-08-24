import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-filed";
import { Checkbox } from "@/components/ui/checkbox";
import { getFormatBrand, getFormatCategory } from "@/helper/helper";
import { useGetBrandMutation } from "@/api/hooks/brand/use-get-brand.mutation";
import { useGetCategoryMutation } from "@/api/hooks/category/use-get-category.mutation";
import { StoreProductType } from "@/schemas/product.schema";
import { ProductFormProps } from "@/types/product.type";
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import { ImageUpload } from "@/components/image-upload";

interface OptionType {
  brands: { label: string; value: number }[];
  categories: { label: string; value: number }[];
}

export const ProductForm = ({
  errors,
  register,
  control,
  images,
  setImages,
  onSubmitFn,
  isPending,
}: ProductFormProps) => {
  const [options, setOptions] = useState<OptionType>({
    brands: [],
    categories: [],
  });

  const { data: brand } = useGetBrandMutation();
  const { data: category } = useGetCategoryMutation();

  useEffect(() => {
    if (brand && brand.data && category && category.data) {
      const brands = getFormatBrand(brand) || [];
      const categories = getFormatCategory(category) || [];
      setOptions((prev: OptionType) => ({
        ...prev,
        brands: brands,
        categories: categories,
      }));
    }
  }, [brand, category]);

  return (
    <form onSubmit={onSubmitFn}>
      <article className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InputField
                label="Product Name"
                type="text"
                required={true}
                placeholder="Enter product name"
                error={errors.title?.message}
                {...register("title")}
              />
              <Textarea
                label="Description"
                required={true}
                placeholder="Enter description"
                className="min-h-[160px]"
                error={errors.description?.message}
                {...register("description")}
              />
              <p className="text-xs text-gray-500">
                Recommended: One fullstop (.) one line(1)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SEO Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InputField
                label="Meta Title"
                type="text"
                required={true}
                placeholder="Enter meta title for SEO"
                error={errors.metaTitle?.message}
                {...register("metaTitle")}
              />
              <p className="text-xs text-gray-500">
                Recommended: 50-60 characters
              </p>

              <Textarea
                label="Meta Description"
                required={true}
                placeholder="Enter meta description for SEO"
                className="min-h-[80px]"
                error={errors.metaDescription?.message}
                {...register("metaDescription")}
              />
              <p className="text-xs text-gray-500">
                Recommended: 150-160 characters
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Category</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <div className="w-full">
                <SelectField<StoreProductType>
                  name="categoryId"
                  label="Category"
                  control={control}
                  options={options.categories}
                  required
                />
              </div>

              <div className="w-full ml-4">
                <SelectField<StoreProductType>
                  name="brandId"
                  label="Brand"
                  control={control}
                  options={options.brands}
                  required
                />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Quantity Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <div className="w-full ml-4">
                <InputField
                  label="Number of Packet"
                  type="number"
                  required={true}
                  placeholder="0.00"
                  error={errors.packet?.message}
                  {...register("packet", { valueAsNumber: true })}
                />
              </div>
              <div className="w-full ml-4">
                <InputField
                  label="Per Packet Pieces"
                  type="number"
                  required={true}
                  placeholder="0.00"
                  error={errors.pis?.message}
                  {...register("pis", { valueAsNumber: true })}
                />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6">
          <ImageUpload images={images} setImages={setImages} />

          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InputField
                label="Price"
                type="number"
                required={true}
                placeholder="0.00"
                error={errors.price?.message}
                {...register("price", { valueAsNumber: true })}
              />

              <InputField
                label="Discount Price"
                type="number"
                placeholder="0.00"
                error={errors.discountPrice?.message}
                {...register("discountPrice", { valueAsNumber: true })}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inventory</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                <InputField
                  label="Quantity"
                  type="number"
                  required={true}
                  placeholder="Enter quantity"
                  error={errors.quantityInStock?.message}
                  {...register("quantityInStock", { valueAsNumber: true })}
                />

                <div className="flex items-center gap-3">
                  <Controller
                    name="isDelivery"
                    control={control}
                    render={({ field }) => (
                      <Checkbox
                        id="isDelivery"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    )}
                  />
                  <Label htmlFor="isDelivery">Is Delivery Free?</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </article>
      <div className="flex justify-end gap-3 mt-8">
        <Button isLoading={isPending} disabled={isPending} type="submit">
          Submit
        </Button>
      </div>
    </form>
  );
};
