import Link from "next/link";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { BlogType } from "@/types/post.type";
import { slugify } from "@/helper/helper";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Calendar, User } from "lucide-react";
import { format } from "date-fns";
import { ShareButton } from "../common/share-button";

export const BlogCard = ({ blog }: { blog: BlogType }) => {
  const path = `/blogs/${blog.id}/${slugify(blog.title)}`;
  const url = `${window.location.origin}${path}`;

  return (
    <Card
      key={blog.id}
      className={cn(
        "group relative bg-gradient-to-br from-slate-50 to-white border border-slate-200/60 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 p-0 sm:p-0 lg:p-0"
      )}>
      <div className="aspect-video relative overflow-hidden rounded-t-lg">
        <Link href={path}>
          <Image
            fill
            src={blog?.image || "/placeholder.svg"}
            alt={blog.title}
            className="absolute w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </div>

      <ShareButton url={url} text={slugify(blog.title)} />

      <Link href={path}>
        <CardHeader className="px-4 sm:px-6">
          <CardTitle className="text-lg md:text-2xl font-semibold line-clamp-1 group-hover:text-primary transition-colors tracking-wider">
            {blog.title}
          </CardTitle>
          <CardDescription className="text-lg tracking-wider text-muted-foreground line-clamp-4">
            {blog.description}
          </CardDescription>
        </CardHeader>
      </Link>
      <Link href={path}>
        <CardContent className="px-4 pb-4 sm:pb-6 sm:px-6">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="font-medium">{blog.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{format(blog?.createdAt, "MMMM d, yyyy")}</span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
};
