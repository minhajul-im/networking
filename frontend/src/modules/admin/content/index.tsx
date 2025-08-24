"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useUpdateStoreContent } from "@/controllers/admin-content.controller";
import {
  PRIVACY_POLICY,
  RETURN_POLICY,
  TERMS_AND_CONDITIONS,
} from "@/constant";
import { ContentForm } from "./form";

export const ContentPage = () => {
  const {
    content,
    setContent,
    seo,
    setActiveTab,
    isLoading,
    onChangeSeo,
    onSubmitFn,
  } = useUpdateStoreContent();

  return (
    <section>
      <Tabs
        defaultValue={RETURN_POLICY}
        className={cn("flex flex-col gap-2")}
        onValueChange={setActiveTab}>
        <TabsList className={cn("flex-wrap w-fit h-12")}>
          <TabsTrigger value={RETURN_POLICY}>Return Policy</TabsTrigger>
          <TabsTrigger value={TERMS_AND_CONDITIONS}>
            Terms & Conditions
          </TabsTrigger>
          <TabsTrigger value={PRIVACY_POLICY}>Privacy Policy</TabsTrigger>
        </TabsList>
        <TabsContent value={RETURN_POLICY}>
          <ContentForm
            title="Return Policy"
            seo={seo}
            content={content}
            onChangeSeo={onChangeSeo}
            onChangeContent={setContent}
            isLoading={isLoading}
            onSubmitFn={onSubmitFn}
          />
        </TabsContent>
        <TabsContent value={TERMS_AND_CONDITIONS}>
          <ContentForm
            title="Terms & Conditions"
            seo={seo}
            content={content}
            onChangeSeo={onChangeSeo}
            onChangeContent={setContent}
            isLoading={isLoading}
            onSubmitFn={onSubmitFn}
          />
        </TabsContent>
        <TabsContent value={PRIVACY_POLICY}>
          <ContentForm
            title="Privacy Policy"
            seo={seo}
            content={content}
            onChangeSeo={onChangeSeo}
            onChangeContent={setContent}
            isLoading={isLoading}
            onSubmitFn={onSubmitFn}
          />
        </TabsContent>
      </Tabs>
    </section>
  );
};
