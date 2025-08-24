"use client";

import React from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TableLoadingNoData } from "@/components/common/table-loading-no-data";
import { NoDataFound } from "@/components/common/no-data-found";
import { Loading } from "@/components/common/loading";
import { ModalShowType } from "@/types/common.type";
import { CopyButton } from "@/components/common/copy-button";
import { DistributorType } from "@/types/distributor.type";
import {
  characterTruncate,
  getLabelToValue,
  getValueToLabel,
} from "@/helper/helper";
import { statusOptions, typeOptions } from "@/constant";
import {
  useGetAdminDistributor,
  useStatusDistributor,
} from "@/controllers/admin-distributor.controller";
import { DistributorFilter } from "./filter";

interface Props {
  onShowModal: ModalShowType;
}

export const DistributorList = ({ onShowModal }: Props) => {
  const { isPending, onSubmitFn } = useStatusDistributor();
  const { isLoading, data, setFilters, onReset, onSearch } =
    useGetAdminDistributor();

  return (
    <section>
      <DistributorFilter
        onReset={onReset}
        onSearch={onSearch}
        setFilter={setFilters}
      />
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Unique ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Thana</TableHead>
              <TableHead>District</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableLoadingNoData colSpan={10}>
                <Loading />
              </TableLoadingNoData>
            ) : data && data?.data && data?.data?.length > 0 ? (
              data?.data?.map((distributor: DistributorType, index: number) => (
                <TableRow key={distributor.id}>
                  <TableCell className="font-medium">{`#${
                    index + 1
                  }`}</TableCell>
                  <TableCell className="font-medium">
                    <div className="flex items-center">
                      <span className="font-medium">
                        {characterTruncate(distributor.uniqueId)}
                      </span>
                      <CopyButton id={distributor.uniqueId} />
                    </div>
                  </TableCell>
                  <TableCell>{distributor.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-muted-foreground">
                        {distributor.phone}
                      </p>
                      <CopyButton className="size-6" id={distributor.phone} />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="min-w-[200px]">{distributor.address}</div>
                  </TableCell>
                  <TableCell>{distributor.thana}</TableCell>
                  <TableCell>{distributor.district}</TableCell>
                  <TableCell>
                    <Select
                      disabled={isPending}
                      onValueChange={(value) => {
                        const type = getValueToLabel(
                          Number(value),
                          typeOptions
                        );
                        onSubmitFn(distributor.id, { type });
                      }}
                      value={getLabelToValue(
                        distributor?.type,
                        typeOptions
                      ).toString()}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {typeOptions.map((type) => (
                          <SelectItem
                            key={type.value}
                            value={type.value.toString()}
                            className="capitalize">
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select
                      disabled={isPending}
                      onValueChange={(value) => {
                        const status = getValueToLabel(
                          Number(value),
                          statusOptions
                        );
                        onSubmitFn(distributor.id, { status });
                      }}
                      value={getLabelToValue(
                        distributor?.status,
                        statusOptions
                      ).toString()}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((status) => (
                          <SelectItem
                            key={status.value}
                            value={status.value.toString()}
                            className="capitalize">
                            {status.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          onShowModal(
                            "EDIT",
                            distributor.name,
                            "max-w-3xl",
                            distributor
                          )
                        }
                        className="text-info hover:text-info/70">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() =>
                          onShowModal(
                            "DELETE",
                            distributor.name,
                            "max-w-xl",
                            distributor.id
                          )
                        }
                        variant="ghost"
                        className="text-destructive hover:text-destructive/70">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableLoadingNoData colSpan={10}>
                <NoDataFound
                  title="No Distributors Found"
                  description="No distributors are available at the moment."
                />
              </TableLoadingNoData>
            )}
          </TableBody>
          {data && data?.data && data?.data?.length > 0 && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={9} className="font-bold">
                  Total Distributors
                </TableCell>
                <TableCell className="font-bold text-end">
                  {data?.data?.length}
                </TableCell>
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </Card>
    </section>
  );
};
