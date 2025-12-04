import { FC, RefObject, useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem } from "@/shared/ui/form";
import { ChatFormSchema, TypeChatFormSchema } from "../schemes/chatFormShcema";
import { useChannelMessage } from "../hooks/useChannelMessage";
import { IChannel } from "@/entities/channel/types/types";
import { useActions } from "@/shared/hooks/useActions";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { ChatInputField } from "@/features/chat/ui/chatInputField";
import { TextFormatToolbar } from "@/features/text/ui/textFormatToolbar";
import { useChatKeyEvent } from "@/features/chat/hooks/useChatKeyEvent";
import { useClickOutside } from "@/shared/hooks/useClickOutside";

interface IChannelChatInput {
  channel: IChannel;
}

export const ChannelInput: FC<IChannelChatInput> = ({ channel }) => {
  const [isTextSelected, setIsTextSelected] = useState(false);
  const [selectionPosition, setSelectionPosition] = useState({
    top: 0,
    left: 0,
  });
  const toolbarRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { setOpen } = useActions();

  const form = useForm<TypeChatFormSchema>({
    resolver: zodResolver(ChatFormSchema),
    defaultValues: {
      content: "",
    },
  });

  const { sendMessage } = useChannelMessage({ channelId: channel.id });

  const placeholderText = `Написать #${channel.name}`;

  const onSubmit = (values: TypeChatFormSchema) => {
    const messageWithBreaks = values.content.replace(/\n/g, "\n");
    sendMessage({
      messageDto: {
        content: messageWithBreaks,
        channelId: channel.id,
        //  fileUrl: values.fileUrl ?? ""
      },
    });
    form.reset();
    form.setFocus("content");
  };

  const handleFilePinModal = useCallback(
    (file?: string) => {
      setOpen({
        type: EModalVariables.MESSAGE_FILE,
        data: {
          message: { content: form.getValues("content"), fileUrl: file ?? "" },
          channelId: channel.id,
        },
        isOpen: true,
      });
    },
    [setOpen, form, channel.id]
  );

  const { handleKeyDown } = useChatKeyEvent({
    form,
    onSubmit,
  });

  // временно откзаываемся от статики
  // usePasteImage({
  //   deps: [channel],
  //   callbackFn: (image: string) => {
  //     handleFilePinModal(image);
  //   },
  // });

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      setSelectionPosition({
        top: rect.top + 22,
        left: rect.left + 70,
      });
      setIsTextSelected(true);
    }
  };

  useClickOutside(toolbarRef as RefObject<HTMLElement>, () =>
    setIsTextSelected(false)
  );

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="shrink-0 relative"
      >
        <div
          className="relative"
          onMouseUp={handleTextSelection}
          onKeyUp={handleTextSelection}
        >
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <ChatInputField
                    ref={inputRef}
                    onSudmit={onSubmit}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder={placeholderText}
                    onFileAttach={handleFilePinModal}
                    onKeyDown={handleKeyDown}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          {isTextSelected && (
            <div
              className="absolute"
              style={{
                top: `${selectionPosition.top}px`,
                left: `${selectionPosition.left}px`,
                transform: "translateX(-50%)",
              }}
            >
              <TextFormatToolbar
                inputRef={inputRef}
                form={form}
                ref={toolbarRef}
              />
            </div>
          )}
        </div>
      </form>
    </Form>
  );
};
