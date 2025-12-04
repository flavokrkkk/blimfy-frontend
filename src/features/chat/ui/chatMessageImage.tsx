import { IChannelMessage } from "@/entities/channel/types/types";
import { IMember } from "@/entities/server/types/types";
import { useActions } from "@/shared/hooks/useActions";
import { useSkeletonImage } from "@/shared/hooks/useSkeletonImage";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { FC, useRef } from "react";

interface IMessageImage {
  url: string;
  message: IChannelMessage;
  authorMember: IMember;
  timestamp: string;
}
export const MessageImage: FC<IMessageImage> = ({
  message,
  url,
  authorMember,
  timestamp,
}) => {
  const { setOpen } = useActions();
  const containerRef = useRef<HTMLButtonElement>(null);
  const { isLoaded, handleIsLoaded } = useSkeletonImage();

  const handleOpenViewImage = () => {
    setOpen({
      isOpen: true,
      type: EModalVariables.VIEW_IMAGE,
      data: {
        image: url,
        author: authorMember,
        message,
        timestamp,
      },
    });
  };

  return (
    <button
      ref={containerRef}
      className="relative rounded-lg mt-2 overflow-hidden inline-flex items-center justify-center transition-all min-w-[140px] min-h-[120px] max-w-[340px] max-h-[340px]"
      onClick={handleOpenViewImage}
    >
      <img
        src={url}
        alt={message.content || "Изображение в сообщении"}
        className={`object-contain w-full h-full min-w-[140px] min-h-[120px] transition-opacity duration-300 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        loading="lazy"
        onLoad={handleIsLoaded}
      />
    </button>
  );
};
