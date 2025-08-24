import { Edit, Trash2, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableLoadingNoData } from "@/components/common/table-loading-no-data";
import { Loading } from "@/components/common/loading";
import { NoDataFound } from "@/components/common/no-data-found";
import Link from "next/link";
import { PostListProps, PostType } from "@/types/post.type";
import { setEditModal } from "@/redux/slice/edit-modal-slice";
import { useDispatch } from "react-redux";
import { format } from "date-fns";
import Image from "next/image";
import { useRouter } from "next/navigation";

export const PostList = ({
  postList,
  isLoading,
  onShowModal,
}: PostListProps) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const setStore = (post: PostType) => {
    dispatch(setEditModal(post));
    router.push("/admin/posts/edit");
  };

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Image</TableHead>
            <TableHead>Author</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableLoadingNoData colSpan={6}>
              <Loading />
            </TableLoadingNoData>
          ) : postList?.data && postList?.data?.length > 0 ? (
            postList?.data.map((post: PostType, i: number) => (
              <TableRow key={post.id}>
                <TableCell className="font-medium">{i + 1}</TableCell>
                <TableCell>{format(post?.createdAt, "MMMM d, yyyy")}</TableCell>
                <TableCell>
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={post?.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="absolute w-full rounded-lg h-full object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell>{post.author}</TableCell>
                <TableCell>
                  <div className="line-clamp-1 max-w-sm">{post.title}</div>
                </TableCell>
                <TableCell>
                  <div className="line-clamp-1 max-w-sm">
                    {post.description}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2 items-center">
                    <Link href={`/admin/posts/${post.id}`}>
                      <Button
                        onClick={() => setStore(post)}
                        variant="ghost"
                        size="sm"
                        className="text-info hover:text-info/70">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setStore(post)}
                      className="text-info hover:text-info/70">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        onShowModal("DELETE", post.title, "max-w-xl", post.id)
                      }
                      className="text-destructive hover:text-destructive/70">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableLoadingNoData colSpan={7}>
              <NoDataFound
                title="No Posts Found"
                description="No posts are available at the moment. Add some posts to get started."
              />
            </TableLoadingNoData>
          )}
        </TableBody>
        {postList?.data && postList?.data?.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={6} className="font-bold">
                Total Posts
              </TableCell>
              <TableCell className="font-bold text-end">
                {postList?.data.length}
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </Card>
  );
};
