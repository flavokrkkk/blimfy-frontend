import { FC } from "react";
import { CloudUpload, Repeat, X } from "lucide-react";
import { useSkeletonImage } from "@/shared/hooks/useSkeletonImage";
import { Image } from "@/shared/ui/image";
import { Skeleton } from "@/shared/ui/skeleton";
import { FileBadge } from "./fileBadge";
import { useFileUpload } from "../hooks/useFileUpload";
import { useDropzone } from "react-dropzone";

interface IFileUpload {
  endpoint: "messageFile" | "serverImage";
  value: string;
  onChange: (url: string) => void;
}

const FileUpload: FC<IFileUpload> = ({ endpoint, value, onChange }) => {
  const { isLoaded, handleIsLoaded } = useSkeletonImage();
  const { fileType, handleRemove, handleUpload } = useFileUpload({
    value,
    onChange,
  });

  const handleReset = () => onChange("");

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleUpload,
    accept:
      endpoint === "serverImage"
        ? { "image/*": [] }
        : { "image/*": [], "application/pdf": [".pdf"] },
    maxFiles: 1,
  });

  if (value && fileType !== "pdf" && endpoint === "serverImage") {
    return (
      <section className="flex justify-center w-full">
        <div className="relative h-20 w-20">
          {!isLoaded && <Skeleton className="h-20 w-20 rounded-full" />}
          <Image
            src={value}
            alt="Upload"
            className="rounded-full h-20 w-20 object-cover"
            onLoad={handleIsLoaded}
          />
          <button
            className="bg-rose-500 text-white p-1 rounded-full absolute top-0 right-0 shadow-sm"
            type="button"
            onClick={handleRemove}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </section>
    );
  }

  if (value && fileType !== "pdf" && endpoint === "messageFile") {
    return (
      <section className="w-full relative flex justify-center bg-gray-mode-600 shadow-lg rounded-lg">
        <div className="max-w-[320px] group overflow-hidden ">
          <div className="aspect-[4/4] relative bg-gray-mode-600 p-0.5 rounded-xl overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 z-10 pointer-events-none rounded-xl" />
            <Image
              src={value}
              alt="Preview"
              className={`max-w-full max-h-full transition-opacity duration-300 ${
                isLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={handleIsLoaded}
              styles={{
                width: "auto",
                height: "auto",
                objectFit: "contain",
              }}
            />
            {!isLoaded && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-sm z-20">
                Загрузка...
              </div>
            )}
          </div>
          <button
            type="button"
            className="absolute top-2 right-10 z-30 bg-black/60 text-white rounded-full p-1 hover:bg-black/80 transition-opacity"
          >
            <Repeat size={16} />
          </button>
          <button
            type="button"
            className="absolute top-2 right-2 z-30 bg-black/60 text-white rounded-full p-1 hover:bg-black/80 transition-opacity"
            onClick={handleReset}
          >
            <X size={16} />
          </button>
        </div>
      </section>
    );
  }

  if (value && fileType === "pdf") {
    return (
      <FileBadge url={value}>
        <button
          onClick={handleRemove}
          className="flex-shrink-0 bg-rose-500 text-white p-1.5 rounded-full hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm transition-colors"
          type="button"
          aria-label="Remove file"
        >
          <X className="h-4 w-4" />
        </button>
      </FileBadge>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`w-full p-4 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-300 ease-in-out ${
        isDragActive
          ? "border-indigo-500 bg-blue-50"
          : "border-gray-300 bg-gray-mode-500 hover:border-indigo-500 hover:bg-gray-mode-300"
      }`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center space-y-2 justify-center text-center">
        <CloudUpload className="w-12 h-12 text-zinc-400 " />
        <div>
          <p className="text-sm font-medium text-zinc-500 hover:text-indigo-500">
            {isDragActive
              ? "Drop the file here"
              : "Choose a file or drag and drop"}
          </p>
          <p className="text-xs text-zinc-500">Image (4MB)</p>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
