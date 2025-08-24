"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DistributorFilterType } from "@/types/distributor.type";

interface Props {
  onReset: () => void;
  onSearch: (text?: string) => void;
  setFilter: (filter: DistributorFilterType) => void;
}

export const DistributorFilter = ({ onSearch, onReset, setFilter }: Props) => {
  const [query, setQuery] = React.useState("");
  const [filter, setLocalFilter] = React.useState<DistributorFilterType>({});

  React.useEffect(() => {
    setFilter(filter);
  }, [filter, setFilter]);

  const handleReset = () => {
    setQuery("");
    setLocalFilter({});
    onReset();
  };

  return (
    <div className="flex flex-wrap items-center justify-end mb-4 gap-2 w-full">
      <Select
        value={filter.type || ""}
        onValueChange={(value) =>
          setLocalFilter((prev) => ({ ...prev, type: value || undefined }))
        }>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Select type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Wholesaler">Wholesaler</SelectItem>
          <SelectItem value="Distributor">Distributor</SelectItem>
          <SelectItem value="Retailer">Retailer</SelectItem>
        </SelectContent>
      </Select>
      <Select
        value={filter.status || ""}
        onValueChange={(value) =>
          setLocalFilter((prev) => ({ ...prev, status: value || undefined }))
        }>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Select status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Pending">Pending</SelectItem>
          <SelectItem value="Active">Active</SelectItem>
          <SelectItem value="Inactive">Inactive</SelectItem>
        </SelectContent>
      </Select>
      <Input
        placeholder="Search distributors…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={cn(
          "h-10 w-xs focus:outline-none focus:ring-[1px] focus:ring-primary transition"
        )}
      />
      <Button variant="outline" onClick={handleReset} type="button">
        <X className="w-4 h-4 mr-1" />
        Reset
      </Button>
      <Button type="button" onClick={() => onSearch(query)}>
        <Filter className="w-4 h-4 mr-1" />
        Filter
      </Button>
    </div>
  );
};
