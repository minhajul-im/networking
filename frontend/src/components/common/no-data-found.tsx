import { FolderX } from "lucide-react";
import { Card } from "../ui/card";

interface NoDataProps {
  title?: string;
  description?: string;
  className?: string;
}

export const NoDataFound = ({
  title = "No data found",
  description = "Add new data to get started",
  className = "",
}: NoDataProps) => {
  return (
    <Card className="w-full">
      <div
        className={`flex w-full flex-col items-center justify-center gap-2 p-8 ${className}`}>
        <FolderX className="h-8 w-8 text-gray-400" />
        <p className="text-gray-500">{title}</p>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
    </Card>
  );
};
