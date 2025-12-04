import { UseFormReturn } from "react-hook-form";

import { FC } from "react";
import { TypeUpsertFormSchema } from "../schemes/upsertServerSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";
import { Input } from "@/shared/ui/input";
import { Link } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import FileUpload from "@/features/file/ui/fileUpload";
import { Loader2 } from "lucide-react";

interface IServerCustomizeForm {
  isPending: boolean;
  form: UseFormReturn<{
    name: string;
    icon: string;
  }>;
  onMutate: (values: TypeUpsertFormSchema) => void;
  onEvent?: () => void;
}

export const ServerUpsertForm: FC<IServerCustomizeForm> = ({
  form,
  isPending,
  onEvent = () => {},
  onMutate,
}) => {
  const isLoading = form.formState.isSubmitting;

  const onSubmit = (values: TypeUpsertFormSchema) => {
    onMutate(values);
    onEvent();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-6 px-6">
          <FormField
            control={form.control}
            name="icon"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <FileUpload
                    endpoint="serverImage"
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-bold text-zinc-500 dark:text-zinc-300/50">
                  Название сервера
                </FormLabel>
                <FormControl>
                  <Input
                    disabled={isLoading || isPending}
                    className="rounded-lg bg-gray-mode-500 shadow-lg border border-zinc-700/30 focus-visible:ring-0 text-white focus-visible:ring-offset-0 placeholder:text-zinc-300"
                    placeholder="Введите название сервера"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
                <p className="text-xs text-zinc-500">
                  Создавая сервер, вы соглашаетесь с
                  <Link
                    to={"https://t.me/blimfy"}
                    target="_blank"
                    className="text-blue-600 mx-1 "
                  >
                    Правилами сообщества
                  </Link>
                  <span className="font-bold">Blimfy</span> .
                </p>
              </FormItem>
            )}
          />
        </div>
        <div className="px-6 py-2">
          <Button disabled={isPending} variant={"indigo"} className="w-full">
            {isPending ? (
              <Loader2 className="text-indigo-700 animate-spin" />
            ) : (
              "Создать"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};
