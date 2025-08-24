"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

interface Props {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
}
export const SelectDateTime = ({ date, setDate }: Props) => {
  return (
    <div className="flex items-center gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="rounded-full w-full flex justify-start">
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPPp") : <span>Pick a date and time</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            initialFocus
          />
          <TimePicker setDate={setDate} date={date} />
        </PopoverContent>
      </Popover>
    </div>
  );
};

interface Props {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
}

const TimePicker = ({ date, setDate }: Props) => {
  const [openHour, setOpenHour] = useState(false);
  const [openMinute, setOpenMinute] = useState(false);

  const updateTime = (hours: number, minutes: number) => {
    if (!date) return;
    const newDate = new Date(date);
    newDate.setHours(hours);
    newDate.setMinutes(minutes);
    setDate(newDate);
  };
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const minutes = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="flex items-center justify-center gap-4 pb-4">
      <div className="flex items-center gap-2">
        <Popover open={openHour} onOpenChange={setOpenHour}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-[100px] justify-between">
              {date ? date.getHours().toString().padStart(2, "0") : "00"}
              <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[100px] p-0">
            <Command>
              <CommandInput placeholder="Hour..." />
              <CommandList className="max-h-[200px] overflow-y-auto">
                {hours.map((hour) => (
                  <CommandItem
                    key={hour}
                    value={hour.toString()}
                    onSelect={() => {
                      updateTime(hour, date?.getMinutes() || 0);
                      setOpenHour(false);
                    }}>
                    {hour.toString().padStart(2, "0")}
                  </CommandItem>
                ))}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        <span className="text-lg">:</span>
        <Popover open={openMinute} onOpenChange={setOpenMinute}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-[100px] justify-between">
              {date ? date.getMinutes().toString().padStart(2, "0") : "00"}
              <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[100px] p-0">
            <Command>
              <CommandInput placeholder="Minute..." />
              <CommandList className="max-h-[200px] overflow-y-auto">
                {minutes.map((minute) => (
                  <CommandItem
                    key={minute}
                    value={minute.toString()}
                    onSelect={() => {
                      updateTime(date?.getHours() || 0, minute);
                      setOpenMinute(false);
                    }}>
                    {minute.toString().padStart(2, "0")}
                  </CommandItem>
                ))}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};
