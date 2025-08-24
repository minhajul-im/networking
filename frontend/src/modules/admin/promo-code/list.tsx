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
import { useDispatch } from "react-redux";
import { setEditModal } from "@/redux/slice/edit-modal-slice";
import { PromoCodeListProps, PromoCodeType } from "@/types/promo.type";
import { SwitchboxWrapper } from "@/components/common/switch-wrapper";
import { getDiscountType } from "@/helper/helper";
import { useStatusPromoCode } from "@/controllers/admin-promo-code.controller";
import { useRouter } from "next/navigation";

export const PromoCodeList = ({
  promoCodeList,
  isLoading,
  onShowModal,
}: PromoCodeListProps) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isPending, onSubmitFn } = useStatusPromoCode();

  const setStore = (item: PromoCodeType) => {
    dispatch(setEditModal(item));
    router.push("/admin/promo-code/edit");
  };

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Promo Code</TableHead>
            <TableHead>Discount Type</TableHead>
            <TableHead>Discount Value</TableHead>
            <TableHead>Current Uses</TableHead>
            <TableHead>Start Date</TableHead>
            <TableHead>End Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableLoadingNoData colSpan={10}>
              <Loading />
            </TableLoadingNoData>
          ) : promoCodeList?.data && promoCodeList?.data?.length > 0 ? (
            promoCodeList.data.map((item: PromoCodeType, i: number) => (
              <TableRow key={item.id}>
                <TableCell>{i + 1}</TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell>{item.code}</TableCell>
                <TableCell>{getDiscountType(item.discountType)}</TableCell>
                <TableCell>{item.discountValue}</TableCell>
                <TableCell>{item.currentUses}</TableCell>
                <TableCell>
                  {new Date(item.startDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {new Date(item.endDate).toLocaleDateString()}
                </TableCell>

                <TableCell>
                  <SwitchboxWrapper
                    isDisabled={isPending}
                    onSwitch={() => onSubmitFn(item)}
                    checked={item.isActive}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2 items-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setStore(item)}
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
            <TableLoadingNoData colSpan={10}>
              <NoDataFound title="No Promo Code Data Found!" />
            </TableLoadingNoData>
          )}
        </TableBody>
        {promoCodeList?.data && promoCodeList.data.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={9} className="font-bold">
                Total Promo Codes
              </TableCell>
              <TableCell className="font-bold text-end">
                {promoCodeList.data.length}
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </Card>
  );
};
