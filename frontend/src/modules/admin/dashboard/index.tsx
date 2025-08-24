"use client";

import React from "react";
import { CardSection } from "./card-section";
import { useGetDashboardMutation } from "@/api/hooks/dashboard/use-get-dashboard.mutation";
import { Loading } from "@/components/common/loading";
import { RecentOrdersTable } from "./list";
import { ChartAreaInteractive } from "./chart";

export const DashboardPage = () => {
  const { isLoading, data } = useGetDashboardMutation();

  return (
    <section>
      {isLoading ? (
        <Loading />
      ) : (
        data &&
        data?.data &&
        Object.keys(data?.data)?.length > 0 && (
          <section>
            <div className="flex flex-col gap-4 lg:gap-6">
              <CardSection cardData={data?.data?.card} />
            </div>
            {data?.data?.chartData && data?.data?.chartData?.length > 0 && (
              <ChartAreaInteractive data={data?.data?.chartData} />
            )}
            <RecentOrdersTable orders={data?.data?.recentOrders} />
          </section>
        )
      )}
    </section>
  );
};
