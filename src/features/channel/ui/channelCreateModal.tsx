import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useActions } from "@/shared/hooks/useActions";
import { useCallback, useMemo } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { IServerDto } from "@/entities/server/types/types";
import {
  TypeUpsertChannelFormSchema,
  UpsertChannelFormSchema,
} from "../schemes/upsertChannelSchema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { ChannelCreateForm } from "./channelUpsertForm";
import { useCreateChannel } from "../hooks/useCreateChannel";

export const ChannelCreateModal = () => {
  const isOpen = useAppSelector(modalSelectors.isOpen);
  const type = useAppSelector(modalSelectors.selectType);
  const selectServer = useAppSelector(modalSelectors.data) as {
    server: IServerDto;
  };

  const { toggleModal } = useActions();

  const { createChannel, isPending } = useCreateChannel();

  const form = useForm<TypeUpsertChannelFormSchema>({
    resolver: zodResolver(UpsertChannelFormSchema),
    defaultValues: {
      name: "",
      type: EChannelType.TEXT,
    },
  });

  const isModalOpen = useMemo(() => {
    const shouldReset = isOpen && type === "createChannel";

    if (shouldReset) {
      form.reset({
        name: "",
        type: EChannelType.TEXT,
      });
    }

    return shouldReset;
  }, [type, isOpen, form]);

  const onClose = useCallback(() => {
    form.reset();
    toggleModal(false);
  }, [form]);

  const handleMutateChannel = useCallback(
    (values: TypeUpsertChannelFormSchema) => {
      if (selectServer.server.id) {
        createChannel({
          channelDto: {
            serverId: selectServer.server.id as string,
            ...values,
          },
        });
      }
    },
    [createChannel]
  );

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent className="bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg shadow-2xl mx-auto overflow-hidden">
        <DialogHeader className="pt-4 px-6">
          <DialogTitle className="text-2xl text-center font-bold">
            Создать канал
          </DialogTitle>
        </DialogHeader>
        {isModalOpen && (
          <ChannelCreateForm
            isPending={isPending}
            form={form}
            type="create"
            onEvent={onClose}
            onMutate={handleMutateChannel}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
