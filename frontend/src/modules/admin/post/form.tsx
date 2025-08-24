"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RichTextEditor } from "@/components/tiptap";
import { PostFormProps } from "@/types/post.type";

export const PostFrom = ({
  onSubmitFn,
  errors,
  register,
  isPending,
  images,
  onDeleteFile,
  onUploadFile,
  setFileInputRef,
  content,
  setContent,
}: PostFormProps) => {
  const renderUploader = (type: "postImage") => {
    const image = images[type];
    const index = type === "postImage" ? 0 : 1;

    return (
      <div className="relative group">
        <div className="border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
          {image ? (
            <>
              <Image
                src={image.preview}
                alt={`brand preview`}
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-[160px] object-contain"
                onLoad={() => URL.revokeObjectURL(image.preview)}
              />
              <Button
                onClick={() => onDeleteFile(type)}
                variant="destructive"
                size="iconSm"
                className="absolute top-1 right-1">
                <X className="w-3 h-3" />
              </Button>
            </>
          ) : (
            <label className="w-full h-[185px] flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
              <ImageIcon className="h-8 w-8 text-gray-400 mb-2" />
              <p className="text-xs text-gray-500 text-center select-none">
                Upload a blog image
              </p>
              <input
                type="file"
                ref={(el) => setFileInputRef(el, index)}
                onChange={(e) => onUploadFile(e, type)}
                accept="image/*"
                className="hidden"
                id={`file-upload-${type}`}
              />
            </label>
          )}
        </div>
      </div>
    );
  };

  return (
    <form onSubmit={onSubmitFn}>
      <article className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Blog Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InputField
                label="Title"
                type="text"
                required={true}
                placeholder="Enter blog title"
                error={errors.title?.message}
                {...register("title")}
              />
              <Textarea
                label="Description"
                required={true}
                placeholder="Enter blog description"
                className="min-h-[150px]"
                error={errors.description?.message}
                {...register("description")}
              />
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6 lg:col-span-1">
          <Card>
            <CardContent className="space-y-4">
              <InputField
                label="Author"
                type="text"
                required={true}
                placeholder="Enter meta title for SEO"
                error={errors.author?.message}
                {...register("author")}
              />
              <div className="flex flex-col gap-2">
                <Label>
                  Blog Image <span className="text-red-500 -ml-0.5">*</span>
                </Label>
                {renderUploader("postImage")}
              </div>
            </CardContent>
          </Card>
        </section>
        <section className="space-y-6 lg:col-span-2">
          <RichTextEditor
            label="Content"
            required={true}
            content={content}
            setContent={setContent}
          />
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
