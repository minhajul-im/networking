"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, X, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  onSearch: (date?: Date | undefined, text?: string) => void;
  onReset: () => void;
}

export const OrderFilter = ({ onSearch, onReset }: Props) => {
  const [date, setDate] = React.useState<Date | undefined>();
  const [query, setQuery] = React.useState("");

  return (
    <div className="flex flex-wrap items-center justify-end mb-4 gap-2 w-full ">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-[304px] justify-start text-left">
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? formatDate(date) : <span>Select date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="center" className="p-0 w-[304px]">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            captionLayout="dropdown"
          />
        </PopoverContent>
      </Popover>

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
          setDate(undefined);
          setQuery("");
          onReset();
        }}
        type="button">
        <X className="w-4 h-4 mr-1" />
        Reset
      </Button>

      <Button onClick={() => onSearch(date, query)} type="button">
        <Filter className="w-4 h-4 mr-1" />
        Filter
      </Button>
    </div>
  );
};

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
