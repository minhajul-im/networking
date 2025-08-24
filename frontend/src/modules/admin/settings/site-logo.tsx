import { SiteUtilityProps } from "@/types/settings.type";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStoreUpdateSiteImage } from "@/controllers/admin-settings.controller";

export const SiteLogo = ({ siteUtility }: SiteUtilityProps) => {
  const {
    setFileInputRef,
    onDeleteFile,
    onUploadFile,
    images,
    handleSubmit,
    isPending,
  } = useStoreUpdateSiteImage(siteUtility);

  const renderUploader = (type: "logo" | "favicon") => {
    const image = images[type];
    const label = type === "logo" ? "Site Logo" : "Favicon";
    const index = type === "logo" ? 0 : 1;

    return (
      <div className="relative group">
        <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
          {image ? (
            <>
              <Image
                src={image.preview}
                alt={`${label} preview`}
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-full object-contain"
                onLoad={() => URL.revokeObjectURL(image.preview)}
              />
              <Button
                onClick={() => onDeleteFile(type)}
                variant="destructive"
                size="iconSm"
                className="absolute top-1 right-1">
                <X className="w-3 h-3" />
              </Button>
            </>
          ) : (
            <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
              <ImageIcon className="h-8 w-8 text-gray-400 mb-2" />
              <p className="text-xs text-gray-500 text-center select-none">
                Upload {label}
              </p>
              <input
                type="file"
                ref={(el) => setFileInputRef(el, index)}
                onChange={(e) => onUploadFile(e, type)}
                accept="image/*"
                className="hidden"
                id={`file-upload-${type}`}
              />
            </label>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-2 text-center">
          {label}
        </p>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Site Images
          <div className="w-4 h-4 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-xs text-gray-600">?</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {renderUploader("logo")}
          {renderUploader("favicon")}
        </div>
      </CardContent>
      <div className="flex justify-end gap-3 p-4">
        <Button onClick={handleSubmit} disabled={isPending}>
          {isPending ? "Uploading..." : "Submit"}
        </Button>
      </div>
    </Card>
  );
};
