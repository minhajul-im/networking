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
import { useGetProductConfigMutation } from "@/api/hooks/product-config/use-get-product-config.mutation";
import { ModalShowType } from "@/types/common.type";
import { ProductConfigType } from "@/types/product-config";

export const ProductConfigList = ({
  onShowModal,
}: {
  onShowModal: ModalShowType;
}) => {
  const { isLoading, data } = useGetProductConfigMutation();

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Per Packet Pis</TableHead>
            <TableHead>Limit of Product</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableLoadingNoData colSpan={5}>
              <Loading />
            </TableLoadingNoData>
          ) : data?.data && data?.data?.length > 0 ? (
            data?.data.map((item: ProductConfigType, i: number) => (
              <TableRow key={item.id}>
                <TableCell>{i + 1}</TableCell>
                <TableCell>{item.title}</TableCell>
                <TableCell>{item?.pis}</TableCell>
                <TableCell>{item?.limit}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2 items-center ">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        onShowModal("EDIT", item.title, "max-w-xl", item)
                      }
                      className="text-info hover:text-info/70">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        onShowModal("DELETE", item.title, "max-w-xl", item.id)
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
              <NoDataFound title="No Product Config Data Found!" />
            </TableLoadingNoData>
          )}
        </TableBody>
        {data?.data && data?.data?.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4} className="font-bold">
                Total Config
              </TableCell>
              <TableCell className="font-bold text-end">
                {data.data.length}
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </Card>
  );
};
