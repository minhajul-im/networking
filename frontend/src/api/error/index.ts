import toast from "react-hot-toast";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { removeLocalStorage } from "@/helper/helper";

interface ApiError {
  code?: string;
  message?: string;
  response?: {
    status?: number;

    data?: {
      errors?: string[];
      message?: string;
      userType?: string;
    };
  };
  request?: XMLHttpRequest;
}

export const apiErrorHandler = (error: unknown, router: AppRouterInstance) => {
  console.error("API ERROR:", error);

  const axiosError = error as ApiError;

  if (axiosError.code === "ERR_NETWORK" || !axiosError.response) {
    toast.error("Server is unavailable. Please try again later.");
    router.push("/server-error");
    return;
  }

  if (axiosError.response?.status === 401) {
    if (axiosError.response.data?.userType === "admin") {
      removeLocalStorage("admin_token");
      toast.error(
        axiosError.response?.data?.message ||
          "Session expired. Please log in again"
      );
      router.push("/admin/signin");
      return;
    } else {
      removeLocalStorage("token");
      toast.error(
        axiosError.response?.data?.message ||
          "Session expired. Please log in again"
      );
      router.push("/");
      return;
    }
  }

  const errorMessages = axiosError.response?.data?.errors || [
    axiosError.response?.data?.message || "An error occurred",
  ];

  errorMessages.forEach((msg: string) => toast.error(msg));
};

export const checkServerStatus = async () => {
  try {
    const response = await fetch("/api/health-check", {
      method: "HEAD",
      cache: "no-store",
    });
    return response.ok;
  } catch {
    return false;
  }
};
