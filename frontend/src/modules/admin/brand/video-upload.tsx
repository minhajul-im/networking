"use client";

import { VideoIcon, X } from "lucide-react";
import { useRef, ChangeEvent, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { VideoUploadProps } from "@/types/brand.type";
import { Button } from "@/components/ui/button";

export const VideoUpload = ({ video, setVideo }: VideoUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleVideoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const videoObj = {
      preview: URL.createObjectURL(file),
      file: file,
    };
    setVideo(videoObj);
  };

  const handleDeleteVideo = () => {
    if (video?.preview) {
      URL.revokeObjectURL(video.preview);
    }
    setVideo(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    return () => {
      if (video?.preview) {
        URL.revokeObjectURL(video.preview);
      }
    };
  }, [video]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Video For Brand
          <div className="w-4 h-4 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-xs text-gray-600">?</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative group">
          <div className="aspect-video border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
            {video ? (
              <>
                <video
                  src={video.preview}
                  controls
                  className="w-full h-full object-cover"
                />
                <Button
                  onClick={handleDeleteVideo}
                  variant="destructive"
                  size="icon"
                  className="absolute top-1 right-1">
                  <X className="w-3 h-3" />
                </Button>
              </>
            ) : (
              <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
                <VideoIcon className="h-8 w-8 text-gray-400 mb-2" />
                <p className="text-xs text-gray-500 text-center select-none">
                  Click to upload video
                </p>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleVideoUpload}
                  accept="video/*"
                  className="hidden"
                  id="video-upload"
                />
              </label>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
