import FileUpload from "@/features/file/ui/fileUpload";
import { Button } from "@/shared/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/shared/ui/form";
import { FC } from "react";
import { UseFormReturn } from "react-hook-form";
import { TypeFileFormSchema } from "../schemes/fileFormSchema";
import { ChatInputField } from "./chatInputField";

interface IServerCustomizeForm {
  form: UseFormReturn<{
    fileUrl: string;
    content: string;
  }>;
  onMutate: (values: TypeFileFormSchema) => void;
  onEvent?: () => void;
}

const ChatMessageFileForm: FC<IServerCustomizeForm> = ({
  form,
  onEvent = () => {},
  onMutate,
}) => {
  const onSubmit = async (values: TypeFileFormSchema) => {
    onMutate(values);
    onEvent();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-8 px-6">
          <FormField
            control={form.control}
            name="fileUrl"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <FileUpload
                    endpoint="messageFile"
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <ChatInputField
                    type="edit"
                    onSudmit={() => {}}
                    placeholder="Подпись"
                    value={field.value}
                    className="p-0"
                    emojiClassName="top-[13px] right-4"
                    inputClassName="py-[22px] border-zinc-700 px-4 placeholder:font-medium placeholder:text-[13px]"
                    onChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
        <div className="px-6 py-2">
          <Button variant={"indigo"} className="w-full">
            Отправить
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ChatMessageFileForm;
