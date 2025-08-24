"use client";

import { guest_config } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { queryOptions } from "@/lib/query-client";
import { InitialConfigType } from "@/types/settings.type";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { createContext, useContext } from "react";
import toast from "react-hot-toast";

const ConfigContext = createContext<InitialConfigType | null>(null);

export const useConfig = () => {
  const router = useRouter();
  const context = useContext(ConfigContext);

  const { data, error } = useQuery({
    queryKey: ["guest_config"],
    queryFn: () => fetchClient<InitialConfigType>(guest_config),
    initialData: context,
    ...queryOptions,
  });

  if (error) {
    toast.error(error.message);
    router.push("/server-error");
  }

  return { faqs: data?.data?.faqs, config: data?.data?.config };
};

export const ConfigProvider = ({
  children,
  initialConfig,
}: {
  children: React.ReactNode;
  initialConfig?: InitialConfigType;
}) => {
  return (
    <ConfigContext.Provider value={initialConfig || null}>
      {children}
    </ConfigContext.Provider>
  );
};

export { ConfigContext };
