import { IChannelMessage } from "@/entities/channel/types/types";
import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import { UserAvatar } from "@/features/user/ui/userAvatar";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { ReplyIcon } from "@/shared/libs/icons/replyIcon";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { Dialog, DialogContent } from "@/shared/ui/dialog";
import { Image } from "@/shared/ui/image";
import {
  Copy,
  Download,
  Link,
  MoreHorizontal,
  Trash,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useImageEditor } from "../hooks/useImageEditor";
import { DialogTitle } from "@radix-ui/react-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdownMenu";
import { ICurrentUser } from "@/entities/user/types";

const FileViewerModal = () => {
  const {
    handleZoomIn,
    handleZoomOut,
    handleUploadImage,
    handleWheelZoomEvent,
    handleCopyClick,
    handleCopyImage,
    scale,
  } = useImageEditor();

  const isOpen = useAppSelector(modalSelectors.isOpen);
  const type = useAppSelector(modalSelectors.selectType);
  const selectData = useAppSelector(modalSelectors.data) as {
    image: string;
    author: ICurrentUser;
    message: IChannelMessage;
    timestamp: string;
  };

  const { toggleModal } = useActions();

  const isModalOpen = isOpen && type === EModalVariables.VIEW_IMAGE;

  const handleClose = () => toggleModal(false);

  const onCopyLink = () => handleCopyClick(selectData.image);
  const onCopyImage = () => handleCopyImage(selectData.image);

  return (
    <Dialog open={isModalOpen} onOpenChange={handleClose}>
      <DialogContent
        className="overflow-hidden max-w-full h-full"
        closeIcon={false}
        onClick={handleClose}
      >
        <DialogTitle className="hidden">image</DialogTitle>
        <div className="absolute top-3 left-3 z-50 flex text-zinc-300 items-center gap-2">
          <UserAvatar
            fallbackName={selectData.author.username}
            className="md:w-12 md:h-12"
            src={selectData.author.avatar}
          />
          <div className="flex flex-col">
            <span className="text-white font-medium text-sm">
              {selectData.author.username}
            </span>
            <p className="text-xs text-zinc-500 font-medium">
              {selectData.timestamp}
            </p>
          </div>
        </div>

        <div className="absolute right-3 top-3 z-50 flex space-x-3 p-1">
          <div className="flex border gap-x-1 border-zinc-700 rounded-lg gap-1 group-hover:opacity-100 transition-opacity duration-200 bg-gray-mode-600 shadow-sm p-1">
            <button className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white">
              <ReplyIcon />
            </button>
            <button
              className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 transition-all duration-200 hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                handleZoomIn();
              }}
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 transition-all duration-200 hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                handleZoomOut();
              }}
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <button
              className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 transition-all duration-200 hover:text-white"
              value={selectData.image}
              onClick={handleUploadImage}
            >
              <Download className="w-5 h-5" />
            </button>
            <button className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 transition-all duration-200 hover:text-white">
              <Trash className="w-5 h-5" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 transition-all duration-200 hover:text-white">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={20}
                alignOffset={-5}
                className="w-72 bg-gray-mode-600 rounded-lg ml-2"
              >
                <DropdownMenuItem
                  className="text-zinc-300 flex justify-between text-[13px] px-3"
                  onClick={onCopyImage}
                >
                  <span>Копировать изображение</span>
                  <Copy className="h-4 w-4" />
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-zinc-300 flex justify-between text-[13px] px-3"
                  onClick={onCopyLink}
                >
                  <span>Копировать ссылку</span>
                  <Link className="h-4 w-4" />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="border border-zinc-700 rounded-lg gap-1 group-hover:opacity-100 transition-opacity duration-200 bg-gray-mode-600 shadow-sm p-1">
            <button
              className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 transition-all duration-200 hover:text-white"
              onClick={handleClose}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex justify-center items-center h-full">
          <Image
            alt="view-photo"
            className="max-w-[80vw] max-h-[80vh] object-contain transition-transform duration-200"
            styles={{ transform: `scale(${scale})` }}
            src={selectData.image}
            onClick={(e: React.MouseEvent<HTMLImageElement, MouseEvent>) =>
              e.stopPropagation()
            }
            onMouseDown={handleWheelZoomEvent}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FileViewerModal;
