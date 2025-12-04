import { TypeChatFormSchema } from "@/features/channel/schemes/chatFormShcema";
import { cn } from "@/shared";
import { Form, FormControl, FormField, FormItem } from "@/shared/ui/form";
import { FC, useCallback } from "react";
import { UseFormReturn } from "react-hook-form";
import { useChatKeyEvent } from "../hooks/useChatKeyEvent";
import { ChatImagePreview } from "./chatImagePreview";
import { FormFooter } from "./chatFormFooter";
import { CharacterCounter } from "@/shared/ui/characterCounter";
import { ChatInputField } from "./chatInputField";

interface IChatMessageForm {
  isPending: boolean;
  form: UseFormReturn<{
    content: string;
    fileUrl?: string;
  }>;
  previousContent: string;
  onSubmit: (values: TypeChatFormSchema) => void;
}

export const ChatMessageForm: FC<IChatMessageForm> = ({
  isPending,
  previousContent,
  form,
  onSubmit,
}) => {
  const { watch, setValue } = form;
  const fileUrl = watch("fileUrl");

  const { handleKeyDown } = useChatKeyEvent({
    form,
    onSubmit,
  });

  const handleRemoveImage = useCallback(() => {
    setValue("fileUrl", "");
  }, [form]);

  return (
    <Form {...form}>
      <div className={cn("pt-2 space-y-1 max-w-full")}>
        {fileUrl && (
          <ChatImagePreview
            content={previousContent}
            fileUrl={fileUrl}
            onRemove={handleRemoveImage}
          />
        )}

        <form
          className="flex items-center w-full gap-x-2 max-w-full"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem className="w-full max-w-full">
                <FormControl>
                  <div className="relative w-full max-w-full">
                    <ChatInputField
                      {...field}
                      type="edit"
                      disabled={isPending}
                      placeholder={
                        fileUrl
                          ? "Добавьте описание к фото"
                          : "Редактирование сообщения"
                      }
                      className={cn("p-0")}
                      onKeyDown={handleKeyDown}
                    />
                    <CharacterCounter value={field.value} />
                  </div>
                </FormControl>
              </FormItem>
            )}
          />
        </form>
        <FormFooter />
      </div>
    </Form>
  );
};
