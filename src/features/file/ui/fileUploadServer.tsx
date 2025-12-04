import { useSkeletonImage } from "@/shared/hooks/useSkeletonImage";
import { Image } from "@/shared/ui/image";
import { Skeleton } from "@/shared/ui/skeleton";
import { PencilIcon } from "lucide-react";
import { FC } from "react";
import { useFileUpload } from "../hooks/useFileUpload";
import { useDropzone } from "react-dropzone";

interface IFileUpload {
  endpoint: "messageFile" | "serverImage";
  value: string;
  onChange: (url: string) => void;
}

const FileUploadServer: FC<IFileUpload> = ({ endpoint, value, onChange }) => {
  const { isLoaded, handleIsLoaded } = useSkeletonImage();

  const { handleUpload } = useFileUpload({
    value,
    onChange,
  });

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: handleUpload,
    accept:
      endpoint === "serverImage"
        ? { "image/*": [] }
        : { "image/*": [], "application/pdf": [".pdf"] },
    maxFiles: 1,
  });

  return (
    <section className="flex justify-center w-full" {...getRootProps()}>
      {!isLoaded && <Skeleton className="w-16 h-16 rounded-2xl" />}
      <div className="relative group">
        <input {...getInputProps()} />
        <Image
          src={value}
          alt="Upload"
          className="rounded-2xl"
          onLoad={handleIsLoaded}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl">
          <PencilIcon className="h-6 w-6 text-white cursor-pointer" />
        </div>
      </div>
    </section>
  );
};

export default FileUploadServer;
