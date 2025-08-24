import Image from "next/image";
import { Edit, Trash2, Package } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ProductListProps, ProductTypeAdmin } from "@/types/product.type";
import { TableLoadingNoData } from "@/components/common/table-loading-no-data";
import { Loading } from "@/components/common/loading";
import { SwitchboxWrapper } from "@/components/common/switch-wrapper";
import { NoDataFound } from "@/components/common/no-data-found";
import { setEditModal } from "@/redux/slice/edit-modal-slice";
import { useDispatch } from "react-redux";
import {
  checkAllDeliveryStatus,
  extractTextFromDescription,
  formatCurrency,
  getStockStatus,
} from "@/helper/helper";
import { useAdminStatusProduct } from "@/controllers/admin-product.controller";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";

export const ProductList = ({
  productList,
  isLoading,
  onShowModal,
}: ProductListProps) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { statusLoading, onSubmitFn } = useAdminStatusProduct();

  const setStore = (product: ProductTypeAdmin) => {
    dispatch(setEditModal(product));
    router.push("/admin/products/edit");
  };

  const status = checkAllDeliveryStatus(productList);

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Product Details</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>
              <div className="flex gap-4 items-center">
                Is Delivery Free?
                <Checkbox
                  checked={status}
                  disabled={statusLoading}
                  onCheckedChange={() =>
                    onSubmitFn({ data: { isDelivery: !status } })
                  }
                />
              </div>
            </TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableLoadingNoData colSpan={8}>
              <Loading />
            </TableLoadingNoData>
          ) : productList?.data && productList?.data?.length > 0 ? (
            productList?.data?.map((product: ProductTypeAdmin, i: number) => {
              const stockStatus = getStockStatus(product.quantityInStock);
              const plainDescription = extractTextFromDescription(
                product.description
              );

              return (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{i + 1}</TableCell>

                  <TableCell>
                    <div className="flex items-center gap-6">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        {product.images && product.images.length > 0 ? (
                          <Image
                            src={
                              product.images[0]?.imageUrl || "/placeholder.svg"
                            }
                            alt={product.title}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="w-6 h-6 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-medium text-sm line-clamp-2">
                          {product.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {plainDescription.substring(0, 100)}
                          {plainDescription.length > 100 ? "..." : ""}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="font-medium text-sm">
                    {formatCurrency(product.price)}
                  </TableCell>

                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant={stockStatus.variant} className="text-xs">
                        {stockStatus.label}
                      </Badge>
                      <div className="text-xs text-muted-foreground">
                        Qty: {product.quantityInStock}
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-center items-center">
                      <SwitchboxWrapper
                        checked={product.isDelivery}
                        isDisabled={statusLoading}
                        onSwitch={() =>
                          onSubmitFn({
                            data: { isDelivery: !product.isDelivery },
                            id: product.id,
                          })
                        }
                      />
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-end gap-2 items-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setStore(product)}
                        className="text-info hover:text-info/70">
                        <Edit className="w-4 h-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          onShowModal(
                            "DELETE",
                            product.title,
                            "max-w-xl",
                            product.id
                          )
                        }
                        className="text-destructive hover:text-destructive/70">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableLoadingNoData colSpan={6}>
              <NoDataFound
                title="No Products Found"
                description="No products are available at the moment. Add some products to get started."
              />
            </TableLoadingNoData>
          )}
        </TableBody>
        {productList?.data && productList?.data?.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={5} className="font-bold">
                Total Products
              </TableCell>
              <TableCell className="font-bold text-end">
                {productList.data.length}
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </Card>
  );
};
