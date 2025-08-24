import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/common/loading";
import { NoDataFound } from "@/components/common/no-data-found";
import { TableLoadingNoData } from "@/components/common/table-loading-no-data";
import { Edit, Trash2 } from "lucide-react";
import { CategoryListProps, CategoryType } from "@/types/category.type";

export const CategoryList = ({
  categoryList,
  isLoading,
  onShowModal,
}: CategoryListProps) => {
  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Total Product</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableLoadingNoData colSpan={4}>
              <Loading />
            </TableLoadingNoData>
          ) : categoryList?.data && categoryList?.data?.length > 0 ? (
            categoryList?.data.map((item: CategoryType, i: number) => (
              <TableRow key={item.id}>
                <TableCell>{i + 1}</TableCell>
                <TableCell>{item.categoryName}</TableCell>
                <TableCell>{item?.totalProducts ?? "-"}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2 items-center ">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        onShowModal("EDIT", item.categoryName, "max-w-xl", item)
                      }
                      className="text-info hover:text-info/70">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        onShowModal(
                          "DELETE",
                          item.categoryName,
                          "max-w-xl",
                          item.id
                        )
                      }
                      className="text-destructive hover:text-destructive/70">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableLoadingNoData colSpan={4}>
              <NoDataFound title="No Category Data Found!" />
            </TableLoadingNoData>
          )}
        </TableBody>
        {categoryList?.data && categoryList?.data?.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3} className="font-bold">
                Total Category
              </TableCell>
              <TableCell className="font-bold text-end">
                {categoryList.data.length}
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </Card>
  );
};
