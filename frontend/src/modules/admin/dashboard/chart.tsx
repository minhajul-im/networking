"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export const description =
  "An area chart comparing current and previous month sales";

const chartConfig = {
  visitors: {
    label: "Sales",
  },
  currentMonth: {
    label: "Current Month",
    color: "var(--chart-1)",
  },
  previousMonth: {
    label: "Previous Month",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

interface ChartDataEntry {
  date: string;
  currentMonth: number;
  previousMonth: number;
}

interface Props {
  data: ChartDataEntry[];
}

export const ChartAreaInteractive = ({ data }: Props) => {
  const currentDate = new Date();
  const currentMonthName = currentDate.toLocaleString("en-US", {
    month: "long",
  });
  const previousMonthDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() - 1
  );
  const previousMonthName = previousMonthDate.toLocaleString("en-US", {
    month: "long",
  });

  return (
    <Card className="pt-0 mt-6">
      <CardHeader>
        <div className={cn("flex items-center justify-center")}>
          <div className="flex flex-col items-center gap-1">
            <CardTitle>Sales Comparison</CardTitle>
            <CardDescription>
              Showing total sales for {currentMonthName} and {previousMonthName}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[300px] w-full">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="fillCurrentMonth" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-currentMonth)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-currentMonth)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient
                id="fillPreviousMonth"
                x1="0"
                y1="0"
                x2="0"
                y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-previousMonth)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-previousMonth)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                    });
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="currentMonth"
              type="natural"
              fill="url(#fillCurrentMonth)"
              stroke="var(--color-currentMonth)"
              stackId="a"
            />
            <Area
              dataKey="previousMonth"
              type="natural"
              fill="url(#fillPreviousMonth)"
              stroke="var(--color-previousMonth)"
              stackId="a"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
