import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ChatFormSchema, TypeChatFormSchema } from "../schemes/chatFormShcema";
import { Dispatch, SetStateAction, useCallback, useEffect } from "react";
import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { useActions } from "@/shared/hooks/useActions";
import { useEditMessage } from "./useChannelEditMessage";
import { IChannelMessage } from "@/entities/channel/types/types";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { EEventKeys } from "@/shared/libs/utils/eventKeys";
import { ICurrentUser } from "@/entities/user/types";

export const useChangeMessage = ({
  message,
  timestamp,
  authorMember,
  editMessageId,
  setIsEditing,
}: {
  message: IChannelMessage;
  authorMember: ICurrentUser;
  timestamp: string;
  editMessageId: string;
  setIsEditing: Dispatch<SetStateAction<string>>;
}) => {
  const { handleChangeMessage, isPending } = useEditMessage({
    channelId: message.channelId,
  });
  const { setOpen } = useActions();

  const isKeyPress = useKeyPress([EEventKeys.ESCAPE]);

  const form = useForm<TypeChatFormSchema>({
    resolver: zodResolver(ChatFormSchema),
    defaultValues: {
      content: message.content,
      // fileUrl: message.fileUrl,
    },
  });

  const isLoading = form.formState.isLoading;

  const onSubmit = (values: TypeChatFormSchema) => {
    console.log(values);
    if (values.content !== message.content) {
      handleChangeMessage({
        channelId: message.channelId,
        messageDto: {
          ...message,
          content: values.content,
          // fileUrl: values.fileUrl ?? "",
        },
      });
      form.reset();
    }

    setIsEditing("");
  };

  const handleOpenDeleteModal = () =>
    setOpen({
      type: EModalVariables.DELETE_MESSAGE,
      data: {
        message,
        timestamp,
        authorMember,
      },
      isOpen: true,
    });

  const toggleEdit = useCallback(() => {
    if (editMessageId === message.id) {
      setIsEditing("");
      return;
    }
    setIsEditing(message.id);
  }, [editMessageId, message.id]);

  const onPinnedMessage = () => {
    setOpen({
      type: EModalVariables.PINNED_MESSAGE,
      data: {
        message,
        timestamp,
        authorMember,
      },
      isOpen: true,
    });
  };

  useEffect(() => {
    if (isKeyPress) {
      setIsEditing("");
    }
  }, [isKeyPress]);

  return {
    isPending: isPending || isLoading,
    form,
    onSubmit,
    toggleEdit,
    onPinnedMessage,
    handleOpenDeleteModal,
  };
};
