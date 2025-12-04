import { UseFormReturn } from "react-hook-form";
import { FC } from "react";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { TypeUpsertChannelFormSchema } from "../schemes/upsertChannelSchema";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared";
import { Hash, Headphones, Loader2 } from "lucide-react";

interface IServerCustomizeForm {
  isPending: boolean;
  type?: "create" | "edit";
  form: UseFormReturn<{
    name: string;
    type: EChannelType;
  }>;
  onMutate: (values: TypeUpsertChannelFormSchema) => void;
  onEvent?: () => void;
}

export const ChannelCreateForm: FC<IServerCustomizeForm> = ({
  form,
  isPending,
  type = "create",
  onEvent = () => {},
  onMutate,
}) => {
  const isLoading = form.formState.isSubmitting;

  const onSubmit = async (values: TypeUpsertChannelFormSchema) => {
    onMutate(values);
    onEvent();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-8 px-6">
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-bold text-zinc-300/50">
                  ТИП КАНАЛА
                </FormLabel>

                <div className="space-y-2 mt-2">
                  <div
                    onClick={() => field.onChange(EChannelType.TEXT)}
                    className={cn(
                      "p-4 border rounded-md cursor-pointer transition-colors",
                      field.value === EChannelType.TEXT
                        ? "border-indigo-500 bg-indigo-500/10"
                        : "border-zinc-700 hover:bg-zinc-700/50"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <Hash className="w-8 h-8 text-zinc-400" />
                      <div>
                        <div className="flex items-center text-zinc-300">
                          <h3 className="font-semibold ">Текст</h3>
                        </div>
                        <p className="text-sm text-zinc-400 font-medium">
                          Отправляйте сообщения, изображения, GIF, эмодзи,
                          мнения и приколы
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    onClick={() => field.onChange(EChannelType.VOICE)}
                    className={cn(
                      "p-4 border rounded-md cursor-pointer transition-colors",
                      field.value === EChannelType.VOICE
                        ? "border-indigo-500 bg-indigo-500/10"
                        : "border-zinc-700 hover:bg-zinc-700/50"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <Headphones className="h-8 w-8 text-zinc-400" />
                      <div>
                        <div className="flex items-center text-zinc-300">
                          <h3 className="font-semibold ">Голос</h3>
                        </div>
                        <p className="text-sm text-zinc-400 font-medium">
                          Общайтесь голосом или в видеонате и пользуйтесь
                          функцией показа экрана
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-bold text-zinc-300/50">
                  Название канала
                </FormLabel>
                <FormControl>
                  <Input
                    disabled={isLoading || isPending}
                    className="rounded-lg bg-gray-mode-500 shadow-lg border border-zinc-700/30 focus-visible:ring-0 text-white focus-visible:ring-offset-0 placeholder:text-zinc-300"
                    placeholder="Введите название канала"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="px-6 py-4">
          <Button disabled={isPending} variant={"indigo"} className="w-full">
            {isPending ? (
              <Loader2 className="text-indigo-700 animate-spin" />
            ) : type === "create" ? (
              "Создать"
            ) : (
              "Сохранить"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};
