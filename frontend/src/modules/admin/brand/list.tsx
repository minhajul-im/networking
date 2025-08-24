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
import { BrandListProps, BrandType } from "@/types/brand.type";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/common/loading";
import { NoDataFound } from "@/components/common/no-data-found";
import { TableLoadingNoData } from "@/components/common/table-loading-no-data";
import { Edit, Trash2, Video } from "lucide-react";
import Image from "next/image";

export const BrandList = ({
  brandList,
  isLoading,
  onShowModal,
}: BrandListProps) => {
  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Brand Thumbnail</TableHead>
            <TableHead>Brand Video</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableLoadingNoData colSpan={5}>
              <Loading />
            </TableLoadingNoData>
          ) : brandList?.data && brandList?.data?.length > 0 ? (
            brandList?.data?.map((brand: BrandType, i: number) => (
              <TableRow key={brand.id}>
                <TableCell>{i + 1}</TableCell>
                <TableCell>{brand.brandName}</TableCell>
                <TableCell>
                  {brand?.brandThumbnail ? (
                    <Image
                      src={brand?.brandThumbnail}
                      alt={brand.brandName}
                      width={150}
                      height={60}
                      className="w-[150px] h-[60px] object-contain"
                    />
                  ) : (
                    <span className="text-gray-400">No Thumbnail</span>
                  )}
                </TableCell>
                <TableCell>
                  {brand.videoUrl ? (
                    <div className="flex gap-2 items-center">
                      <span className="text-success">Video Available</span>
                      <Button
                        onClick={() =>
                          onShowModal(
                            "VIEW-VIDEO",
                            brand.brandName,
                            "max-w-6xl",
                            brand?.videoUrl
                          )
                        }
                        variant="ghost"
                        className="text-success"
                        size="sm">
                        <Video />
                      </Button>
                    </div>
                  ) : (
                    <span className="text-gray-400">No Video</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2 items-center ">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        onShowModal("EDIT", brand.brandName, "max-w-6xl", brand)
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
                          brand.brandName,
                          "max-w-xl",
                          brand.id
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
            <TableLoadingNoData colSpan={5}>
              <NoDataFound title="No Brand Data Found" />
            </TableLoadingNoData>
          )}
        </TableBody>
        {brandList?.data && brandList?.data?.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4} className="font-bold">
                Total Brands
              </TableCell>
              <TableCell className="font-bold text-end">
                {brandList.data.length}
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </Card>
  );
};
