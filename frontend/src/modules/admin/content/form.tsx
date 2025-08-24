"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { Textarea } from "@/components/ui/textarea";
import { RichTextEditor } from "@/components/tiptap";

interface Props {
  title: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
  onChangeSeo: (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => void;
  content: string;
  onChangeContent: (content: string) => void;
  isLoading: boolean;
  onSubmitFn: () => void;
}
export const ContentForm = ({
  title,
  seo,
  onChangeSeo,
  content,
  onChangeContent,
  isLoading,
  onSubmitFn,
}: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <InputField
              label="Meta Title"
              type="text"
              name="metaTitle"
              value={seo.metaTitle}
              onChange={onChangeSeo}
              required={true}
              placeholder="Enter meta title for SEO"
            />
            <p className="text-xs text-gray-500">
              Recommended: 50-60 characters
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <Textarea
              label="Meta Description"
              name="metaDescription"
              required={true}
              value={seo.metaDescription}
              onChange={onChangeSeo}
              placeholder="Enter meta description for SEO"
            />
            <p className="text-xs text-gray-500">
              Recommended: 150-160 keywords
            </p>
          </div>
        </div>
        <div>
          <RichTextEditor
            label="Content"
            required={true}
            className="h-[350px]"
            content={content}
            setContent={onChangeContent}
          />
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button isLoading={isLoading} disabled={isLoading} onClick={onSubmitFn}>
          Submit
        </Button>
      </CardFooter>
    </Card>
  );
};
