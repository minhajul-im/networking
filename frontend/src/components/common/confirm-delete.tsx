"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmProps {
  onClose: () => void;
  onDelete: () => void;
  isLoading?: boolean;
  title?: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
}

export const DeleteConfirm = ({
  onClose,
  onDelete,
  isLoading = false,
  title = "Delete",
  description = "Are you sure you would like to do this?",
  cancelText = "Cancel",
  confirmText = "Confirm",
}: DeleteConfirmProps) => {
  return (
    <div className="bg-background w-full">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col items-center justify-center gap-3">
          <AlertTriangle className="h-12 w-12 text-destructive mt-0.5" />
          <div className="flex flex-col justify-center items-center gap-1.5">
            <h3 className="font-bold text-xl">{title}!</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            disabled={isLoading}
            variant="outline"
            size="sm"
            onClick={onClose}>
            {cancelText}
          </Button>
          <Button
            disabled={isLoading}
            isLoading={isLoading}
            variant="destructive"
            size="sm"
            onClick={onDelete}>
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};
