"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  onSearch: (contact?: string) => void;
  onReset: () => void;
}

export const UserFilter = ({ onSearch, onReset }: Props) => {
  const [query, setQuery] = React.useState("");

  return (
    <div className="flex flex-wrap items-center justify-end mb-4 gap-2 w-full ">
      <Input
        placeholder="Search orders…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={cn(
          "h-10 w-xs focus:outline-none focus:ring-[1px] focus:ring-primary transition"
        )}
      />

      <Button
        variant="outline"
        onClick={() => {
          setQuery("");
          onReset();
        }}
        type="button">
        <X className="w-4 h-4 mr-1" />
        Reset
      </Button>

      <Button onClick={() => onSearch(query)} type="button">
        <Filter className="w-4 h-4 mr-1" />
        Filter
      </Button>
    </div>
  );
};
