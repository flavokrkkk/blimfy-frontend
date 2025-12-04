import { Image } from "@/shared/ui/image";
import clsx from "clsx";
import { FC, PropsWithChildren } from "react";

export const AuthWrapper: FC<
  PropsWithChildren & { imageUrl: string; isFormReverse?: boolean }
> = ({ children, imageUrl, isFormReverse }) => {
  return (
    <div
      className={clsx(
        "w-full h-full md:w-[870px] md:h-[508px] flex-col flex bg-lilac-100 rounded-3xl",
        isFormReverse ? "md:flex-row-reverse" : "md:flex-row"
      )}
    >
      <div className="w-full py-6 md:py-0 p-8 flex items-center justify-center">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt="blimfy-logo"
            className="w-[200px] md:w-[250px]"
          />
        )}
      </div>
      {children}
    </div>
  );
};
