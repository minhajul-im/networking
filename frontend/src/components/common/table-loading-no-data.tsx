import React from "react";
import { TableCell, TableRow } from "../ui/table";

interface TableProps {
  colSpan: number;
  children: React.ReactNode;
}

export const TableLoadingNoData = ({ colSpan, children }: TableProps) => {
  return (
    <TableRow>
      <TableCell colSpan={colSpan} className="h-64">
        <div className="flex justify-center items-center">{children}</div>
      </TableCell>
    </TableRow>
  );
};
