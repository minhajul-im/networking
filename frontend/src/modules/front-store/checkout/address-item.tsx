import { cn } from "@/lib/utils";
import { Edit, Trash2, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { useTranslations } from "next-intl";
import { AddressType } from "@/types/address.type";
import { getCity } from "@/helper/helper";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface PropsType {
  select: AddressType | null;
  address: AddressType;
  onEdit: (a: AddressType) => void;
  onDelete: (a: AddressType) => void;
}

export const AddressItem = ({
  address,
  select,
  onEdit,
  onDelete,
}: PropsType) => {
  const t = useTranslations("Address");
  return (
    <div
      key={address.id}
      className={cn(
        "flex rounded-lg border px-2 pt-2 pb-0 md:p-4",
        "flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-4",
        select?.id === address.id && "ring-2 ring-primary"
      )}>
      <div className="flex flex-1 items-start gap-3 md:items-center">
        <div className="mt-2 md:mt-0">
          <RadioGroupItem
            value={address.id.toString()}
            id={address.id.toString()}
            className={cn(
              "size-6 cursor-pointer",
              select?.id === address.id && "ring-2"
            )}
          />
        </div>

        <div className="flex-1 mt-2 md:mt-0">
          <Label
            htmlFor={address.id.toString()}
            className="cursor-pointer flex flex-col items-start md:flex-row md:items-center">
            <span className="font-medium">{address.fullName}</span>

            <div className="flex flex-col gap-1 text-sm text-muted-foreground md:ml-0 md:flex-row md:items-center md:gap-1">
              {/** PHONE */}
              <div className="flex flex-col gap-1 md:hidden">
                <span>{address.contact}</span>
                <span>{address.address}</span>
                <span>{getCity(address.city)}</span>
              </div>
              {/** DESKTOP */}
              <div className="hidden md:flex md:items-center md:gap-1">
                <VerticalIcon />
                <span>{address.contact}</span>
                <VerticalIcon />
                <span>{address.address}</span>
                <VerticalIcon />
                <span>{getCity(address.city)}</span>
              </div>
            </div>
          </Label>
        </div>

        {/** PHONE */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => onEdit(address)}
                className="text-info">
                <Edit className="mr-2 h-4 w-4 text-info" />
                {t("form.buttons.edit")}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(address)}
                className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4 text-destructive" />
                {t("form.buttons.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      {/** DESKTOP */}
      <div className="flex justify-end md:justify-start">
        <div className="hidden gap-1 md:flex">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(address)}
            className="text-info hover:text-info/70">
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(address)}
            className="text-destructive hover:text-destructive/70">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

const VerticalIcon = () => {
  return (
    <svg
      stroke="currentColor"
      fill="none"
      strokeWidth="2"
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
      height="20px"
      width="20px"
      xmlns="http://www.w3.org/2000/svg">
      <path d="M12 5v14"></path>
    </svg>
  );
};
