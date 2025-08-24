"use client";

import { RenderTextEditor } from "@/components/tiptap/render";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { RootStateType } from "@/redux/store";
import { PostType } from "@/types/post.type";
import { format } from "date-fns";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

export const ViewPost = () => {
  const router = useRouter();
  const post = useSelector((state: RootStateType) => state.modal) as PostType;

  useEffect(() => {
    if (!post) {
      router.push("/admin/posts");
      return;
    }
  }, [post, router]);

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/admin/posts"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-sm text-gray-600">Back to post list</p>
          <h1 className="text-2xl font-semibold">View post</h1>
        </div>
      </div>
      <Card>
        <div className="relative h-60 w-2xl rounded-lg mx-auto">
          <Image
            src={post?.image as string}
            alt={post?.title}
            fill
            className="object-cover absolute rounded-lg"
          />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold">{post?.title}</h1>
          <p className="text-sm text-muted-foreground">{post.description}</p>
        </div>
        <div className="flex justify-between items-center">
          <h2 className="text-base text-muted-foreground font-semibold">
            Author: {post?.author}
          </h2>
          <p className="text-sm text-muted-foreground italic">
            Date: {format(post?.createdAt, "PPPpp")}
          </p>
        </div>

        <RenderTextEditor content={post?.content} />
      </Card>
    </section>
  );
};
