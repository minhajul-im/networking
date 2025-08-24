"use client";

import React from "react";
import { Eye, Trash2 } from "lucide-react";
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
import { NoDataFound } from "@/components/common/no-data-found";
import { Loading } from "@/components/common/loading";
import { ModalShowType } from "@/types/common.type";
import { CopyButton } from "@/components/common/copy-button";
import { useGetUsers } from "@/controllers/admin-user.controller";
import { UserListType } from "@/types/user.type";
import { UserFilter } from "./filter";

interface Props {
  onShowModal: ModalShowType;
}

export const UserList = ({ onShowModal }: Props) => {
  const {
    users,
    isLoading,
    onReset,
    onSearch,
    onNextPage,
    onPrevPage,
    pagination,
  } = useGetUsers();

  return (
    <section>
      <UserFilter onReset={onReset} onSearch={onSearch} />
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>User Address</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableLoadingNoData colSpan={5}>
                <Loading />
              </TableLoadingNoData>
            ) : users && users?.length > 0 ? (
              users?.map((user: UserListType, index: number) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{`#${
                    index + 1
                  }`}</TableCell>
                  <TableCell>{user?.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <span>{user.contact}</span>
                      <CopyButton id={user.contact} />
                    </div>
                  </TableCell>

                  <TableCell>
                    <div
                      role="button"
                      onClick={() =>
                        onShowModal(
                          "ADDRESS",
                          `${user.name}'s Address`,
                          "max-w-3xl",
                          user?.address
                        )
                      }
                      className="font-medium cursor-pointer hover:underline flex items-center gap-2">
                      View Address
                      <Eye className="w-4 h-4 text-info" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        onClick={() =>
                          onShowModal("DELETE", user.name, "max-w-xl", user.id)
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
              <TableLoadingNoData colSpan={5}>
                <NoDataFound
                  title="No Users Found"
                  description="No users are available at the moment."
                />
              </TableLoadingNoData>
            )}
          </TableBody>
          {users && users?.length > 0 && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={4} className="font-bold">
                  Total Users
                </TableCell>
                <TableCell className="font-bold text-end">
                  {users?.length}
                </TableCell>
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </Card>

      {pagination && users && users?.length > 0 && (
        <div className="flex items-center justify-between px-4 py-2">
          <div className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages} (Total:{" "}
            {pagination.total} users)
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onPrevPage}
              disabled={pagination.page <= 1}>
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onNextPage}
              disabled={pagination.page >= pagination.totalPages}>
              Next
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};
