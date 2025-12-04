import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useActions } from "@/shared/hooks/useActions";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { FileFormSchema, TypeFileFormSchema } from "../schemes/fileFormSchema";
import ChatMessageFileForm from "./chatMessageFileForm";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { INewChannelMessageDto } from "@/entities/channel/types/types";
import { useChannelMessage } from "@/features/channel/hooks/useChannelMessage";

const ChatMessageFileModal = () => {
  const isOpen = useAppSelector(modalSelectors.isOpen);
  const type = useAppSelector(modalSelectors.selectType);
  const selectData = useAppSelector(modalSelectors.data) as {
    message: INewChannelMessageDto;
    channelId: string;
  };
  const { toggleModal } = useActions();

  const { sendMessage } = useChannelMessage({
    channelId: selectData.channelId,
  });

  const form = useForm<TypeFileFormSchema>({
    resolver: zodResolver(FileFormSchema),
    defaultValues: {
      // fileUrl: selectData.message.fileUrl ?? "",
      content: selectData.message.content,
    },
  });

  const { isModalOpen, onClose } = useMemo(() => {
    return {
      isModalOpen: isOpen && type === EModalVariables.MESSAGE_FILE,
      onClose: () => {
        form.reset();
        toggleModal(false);
      },
    };
  }, [form, toggleModal, isOpen, type]);

  const handleMutation = (values: TypeFileFormSchema) => {
    if (selectData.channelId) {
      sendMessage({
        messageDto: {
          ...selectData.message,
          content: values.content,
          // fileUrl: values.fileUrl,
        },
      });
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent className="bg-zinc-900 text-white border border-zinc-800 rounded-lg shadow-2xl mx-auto overflow-hidden">
        <DialogHeader className="pt-4 px-6">
          <DialogTitle className="text-2xl text-center leading-5 font-bold">
            Добавить вложение
          </DialogTitle>
          <DialogDescription className="text-center  text-zinc-500 text-[13px]">
            Отправить файл как сообщение
          </DialogDescription>
        </DialogHeader>
        {isModalOpen && (
          <ChatMessageFileForm
            form={form}
            onMutate={handleMutation}
            onEvent={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ChatMessageFileModal;
