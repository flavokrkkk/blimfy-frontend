import supabase from "@/shared/libs/utils/supabase";
import { useCallback, useState } from "react";

export const useFileUpload = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) => {
  const [fileType, setFileType] = useState("");

  const resetFiles = () => onChange("");

  const handleUpload = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      if (file.size > 4 * 1024 * 1024) {
        console.error("File size exceeds 4MB limit");
      }

      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      try {
        const { error } = await supabase.storage
          .from("blimfy")
          .upload(filePath, file, {
            cacheControl: "3600",
            upsert: false,
          });

        if (error) {
          console.error("Upload error:", error);
          return;
        }

        const { data } = supabase.storage.from("blimfy").getPublicUrl(filePath);

        if (data.publicUrl) {
          onChange(data.publicUrl);
          setFileType(fileExt?.toLowerCase() || "");
        } else {
          console.error("Failed to get public URL");
        }
      } catch (error) {
        console.error("Unexpected upload error:", error);
      }
    },
    [onChange]
  );

  const handleRemove = async () => {
    if (!value) return;

    const filePath = value.split("/").pop();

    try {
      const { error } = await supabase.storage
        .from("blimfy")
        .remove([filePath || ""]);

      if (error) {
        console.error("Remove error:", error);
        return;
      }

      resetFiles();
      setFileType("");
    } catch (error) {
      console.error("Unexpected remove error:", error);
    }
  };

  return {
    fileType,
    handleUpload,
    handleRemove,
  };
};
