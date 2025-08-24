import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-filed";
import { getFormatBrand, getFormatCategory } from "@/helper/helper";
import { useGetBrandMutation } from "@/api/hooks/brand/use-get-brand.mutation";
import { useGetCategoryMutation } from "@/api/hooks/category/use-get-category.mutation";
import { useEffect, useState } from "react";
import { ImageUpload } from "@/components/image-upload";
import { SampleFormProps } from "@/types/sample.type";
import { StoreSampleType } from "@/schemas/sample.schema";
import { Controller } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface OptionType {
  brands: { label: string; value: number }[];
  categories: { label: string; value: number }[];
}

export const SampleForm = ({
  errors,
  register,
  control,
  images,
  setImages,
  onSubmitFn,
  isPending,
}: SampleFormProps) => {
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
                label="Sample Name"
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
              <CardTitle>Sample Limit Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Limit Title Field */}
              <InputField
                label="Limit Title"
                type="text"
                required={true}
                placeholder="e.g. 'Free Sample Limit'"
                error={errors.limitTitle?.message}
                {...register("limitTitle")}
              />
              <p className="text-xs text-muted-foreground">
                Max 20-35 characters | Example: Free Sample Limit
              </p>

              <Textarea
                label="Limit Description"
                required={true}
                placeholder="e.g. 'You can only order one free sample. Additional items will be charged.'"
                className="min-h-[100px]"
                error={errors.limitDescription?.message}
                {...register("limitDescription")}
              />
              <p className="text-xs text-muted-foreground">
                Clear explanation for users | First sample is free, additional
                samples require payment
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6">
          <ImageUpload images={images} setImages={setImages} />
          <Card>
            <CardHeader>
              <CardTitle>Category</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="w-full">
                <SelectField<StoreSampleType>
                  name="categoryId"
                  label="Category"
                  control={control}
                  options={options.categories}
                  required
                />
              </div>

              <div className="w-full">
                <SelectField<StoreSampleType>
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
              <CardTitle>Utility Fee</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="w-full">
                <InputField
                  label="Price"
                  type="number"
                  required={true}
                  placeholder="0.00"
                  error={errors.price?.message}
                  {...register("price", { valueAsNumber: true })}
                />
              </div>

              <div className="w-full">
                <InputField
                  label="Number of Free Samples"
                  type="number"
                  required={true}
                  placeholder="0.00"
                  error={errors.pis?.message}
                  {...register("pis", { valueAsNumber: true })}
                />
              </div>
              <div className="flex items-center gap-3 mt-2">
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
                <Label className="cursor-pointer" htmlFor="isDelivery">
                  Is Delivery Free?
                </Label>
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
