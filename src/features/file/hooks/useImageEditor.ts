import { useCopied } from "@/shared/hooks/useCopied";
import { useDownloadFile } from "@/shared/hooks/useDownloadFiles";
import { useCallback, useEffect, useState } from "react";

export const useImageEditor = () => {
  const { handleCopyClick, handleCopyImage } = useCopied();
  const { downloadFile, isDownloading } = useDownloadFile();

  const [scale, setScale] = useState(1);

  const handleZoomIn = useCallback(() => {
    setScale((prev) => Math.min(prev + 0.5, 3));
  }, []);

  const handleZoomOut = useCallback(() => {
    setScale((prev) => Math.max(prev - 0.5, 0.5));
  }, []);

  const handleUploadImage = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const fileLink = event.currentTarget.value;
      if (!fileLink) return;
      downloadFile(fileLink);
    },
    []
  );

  const handleWheelZoom = useCallback(
    (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
        if (e.deltaY < 0) {
          handleZoomIn();
        } else {
          handleZoomOut();
        }
      }
    },
    [handleZoomIn, handleZoomOut]
  );

  const handleWheelZoomEvent = useCallback(
    (e: React.MouseEvent<HTMLImageElement, MouseEvent>) => {
      if (scale > 1 && e.button === 0) {
        e.currentTarget.style.cursor = "grabbing";
        const startX = e.clientX;
        const startY = e.clientY;
        const startScrollLeft = e.currentTarget.scrollLeft;
        const startScrollTop = e.currentTarget.scrollTop;

        const onMouseMove = (moveEvent: MouseEvent) => {
          const dx = moveEvent.clientX - startX;
          const dy = moveEvent.clientY - startY;
          e.currentTarget.scrollLeft = startScrollLeft - dx;
          e.currentTarget.scrollTop = startScrollTop - dy;
        };

        const onMouseUp = () => {
          e.currentTarget.style.cursor = "grab";
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("mouseup", onMouseUp);
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
      }
    },
    []
  );

  useEffect(() => {
    window.addEventListener("wheel", handleWheelZoom, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheelZoom);
    };
  }, [handleWheelZoom]);

  return {
    scale,
    isDownloading,
    handleWheelZoomEvent,
    handleZoomIn,
    handleZoomOut,
    handleCopyClick,
    handleCopyImage,
    handleUploadImage,
  };
};
