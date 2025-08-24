"use client";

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
import { ModalShowType } from "@/types/common.type";
import { FaqType } from "@/types/faqs.type";
import { useGetFaqsMutation } from "@/api/hooks/faqs/use-get-faqs.mutation";

export const FaqList = ({ onShowModal }: { onShowModal: ModalShowType }) => {
  const { data, isLoading } = useGetFaqsMutation();

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Question</TableHead>
            <TableHead>Answer</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableLoadingNoData colSpan={4}>
              <Loading />
            </TableLoadingNoData>
          ) : data?.data && data?.data?.length > 0 ? (
            data?.data?.map((item: FaqType, i: number) => (
              <TableRow key={item.id}>
                <TableCell>{i + 1}</TableCell>
                <TableCell>
                  <div className="max-w-sm line-clamp-1">{item.question}</div>
                </TableCell>
                <TableCell>
                  <div className="max-w-xl line-clamp-1">{item.answer}</div>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2 items-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        onShowModal("EDIT", item.question, "max-w-2xl", item)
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
                          item.question,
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
              <NoDataFound title="No FAQ Data Found!" />
            </TableLoadingNoData>
          )}
        </TableBody>
        {data?.data && data?.data?.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3} className="font-bold">
                Total FAQs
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
