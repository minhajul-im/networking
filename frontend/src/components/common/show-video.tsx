import { Button } from "../ui/button";

export const ShowVideo = ({
  url,
  onClose,
}: {
  url: string;
  onClose: () => void;
}) => {
  return (
    <div>
      <div className="aspect-video border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
        <video src={url} controls className="w-full h-full object-cover" />
      </div>
      <div className="flex justify-end mt-3">
        <Button onClick={onClose} variant="outline">
          Cancel
        </Button>
      </div>
    </div>
  );
};
