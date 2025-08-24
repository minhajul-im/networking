import Image from "next/image";
import { Edit, Trash2 } from "lucide-react";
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
import { SwitchboxWrapper } from "@/components/common/switch-wrapper";
import { NoDataFound } from "@/components/common/no-data-found";
import { setEditModal } from "@/redux/slice/edit-modal-slice";
import { useDispatch } from "react-redux";
import { AdminSampleType, SampleListProps } from "@/types/sample.type";
import { useAdminStatusSample } from "@/controllers/admin-sample.controller";
import { useRouter } from "next/navigation";

export const SampleList = ({
  sampleList,
  isLoading,
  onShowModal,
}: SampleListProps) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isPending, onSubmitFn } = useAdminStatusSample();

  const setStore = (sample: AdminSampleType) => {
    dispatch(setEditModal(sample));
    router.push("/admin/samples/edit");
  };

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Sample Details</TableHead>
            <TableHead className="text-center">Price / Free</TableHead>
            <TableHead className="text-center">
              Number of Free Samples
            </TableHead>
            <TableHead className="text-center">Is Delivery Free?</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableLoadingNoData colSpan={6}>
              <Loading />
            </TableLoadingNoData>
          ) : sampleList?.data && sampleList?.data?.length > 0 ? (
            sampleList?.data.map((sample: AdminSampleType, i: number) => {
              return (
                <TableRow key={sample.id}>
                  <TableCell className="font-medium">{i + 1}</TableCell>

                  <TableCell>
                    <div className="flex items-center gap-6">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        {sample?.images && sample?.images.length > 0 && (
                          <Image
                            src={
                              sample.images[0]?.imageUrl || "/placeholder.svg"
                            }
                            alt={sample.title}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        )}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-medium text-sm line-clamp-2">
                          {sample.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {sample.description.substring(0, 100)}
                          {sample.description.length > 100 ? "..." : ""}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="font-medium text-center">
                    {sample.price}
                  </TableCell>
                  <TableCell className="font-medium text-center">
                    {sample.pis}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-center items-center">
                      <SwitchboxWrapper
                        checked={sample.isDelivery}
                        isDisabled={isPending}
                        onSwitch={() =>
                          onSubmitFn({
                            data: { isDelivery: !sample.isDelivery },
                            id: sample.id,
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
                        onClick={() => setStore(sample)}
                        className="text-info hover:text-info/70">
                        <Edit className="w-4 h-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          onShowModal(
                            "DELETE",
                            sample.title,
                            "max-w-xl",
                            sample.id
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
                title="No Sample Found"
                description="No samples are available at the moment. Add some samples to get started."
              />
            </TableLoadingNoData>
          )}
        </TableBody>
        {sampleList?.data && sampleList?.data?.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={5} className="font-bold">
                Total Samples
              </TableCell>
              <TableCell className="font-bold text-end">
                {sampleList.data.length}
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </Card>
  );
};
