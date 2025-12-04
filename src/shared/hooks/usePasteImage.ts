import { useEffect } from "react";

export const usePasteImage = ({
  deps,
  callbackFn,
}: {
  deps: Array<any>;
  callbackFn?: (image: string) => void;
}) => {
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (e.clipboardData?.files.length) {
        const file = e.clipboardData.files[0];
        if (file.type.startsWith("image/")) {
          e.preventDefault();
          const reader = new FileReader();
          reader.onload = (event) => {
            callbackFn && callbackFn(event.target?.result as string);
          };
          reader.readAsDataURL(file);
        }
      }
    };

    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, [...deps]);
};
