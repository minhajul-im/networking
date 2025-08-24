"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/common/copy-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetUserDistributor } from "@/controllers/user-distributor.controller";
import { AnimationLoading } from "@/components/common/animation-loading";
import { TableLoadingNoData } from "@/components/common/table-loading-no-data";
import { NoDataFound } from "@/components/common/no-data-found";

export const DistributorTable = () => {
  const t = useTranslations("OurPresence");

  const { isLoading, data, setFilter } = useGetUserDistributor();

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex justify-between items-center mt-2">
        <CardTitle className="text-xl sm:text-2xl font-semibold sm:font-bold text-gray-900">
          {t("table.title")}
        </CardTitle>
        <Select onValueChange={(e) => setFilter(e)}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder={t("table.select_type")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Wholesaler">{t("table.wholesaler")}</SelectItem>
            <SelectItem value="Distributor">
              {t("table.distributor")}
            </SelectItem>
            <SelectItem value="Retailer">{t("table.retailer")}</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/50">
                <TableHead>{t("table.header.sl_no")}</TableHead>
                <TableHead>{t("table.header.name")}</TableHead>
                <TableHead>{t("table.header.phone")}</TableHead>
                <TableHead>{t("table.header.address")}</TableHead>
                <TableHead>{t("table.header.thana")}</TableHead>
                <TableHead>{t("table.header.district")}</TableHead>
                <TableHead>{t("table.header.status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableLoadingNoData colSpan={7}>
                  <AnimationLoading />
                </TableLoadingNoData>
              ) : data && data?.length > 0 ? (
                data?.map((distributor, index) => (
                  <TableRow key={distributor.id}>
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-[400]">{distributor.name}</span>
                        <Badge
                          className={cn(
                            "text-xs",
                            distributor.type === "Wholesaler"
                              ? "bg-teal-50 text-teal-600 border border-teal-600"
                              : distributor.type === "Distributor"
                              ? "bg-purple-50 text-purple-600 border border-purple-600"
                              : "bg-blue-50 text-blue-600 border border-blue-600"
                          )}>
                          {distributor.type}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <p className="text-blue-600">
                          <Phone className="inline h-4 w-4 mr-1" />
                          {distributor.phone}
                        </p>
                        <CopyButton
                          id={distributor.phone}
                          successText={t("table.copy_text")}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-700">
                      <MapPin className="inline h-4 w-4 mr-1 text-red-600" />
                      {distributor.address}
                    </TableCell>
                    <TableCell>{distributor.thana}</TableCell>
                    <TableCell>{distributor.district}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          distributor.status === "Active"
                            ? "default"
                            : distributor.status === "Pending"
                            ? "secondary"
                            : "destructive"
                        }>
                        {distributor.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableLoadingNoData colSpan={7}>
                  <NoDataFound
                    title="No Distributor Found"
                    description="Wait for approval"
                  />
                </TableLoadingNoData>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};
