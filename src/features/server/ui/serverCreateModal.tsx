import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useActions } from "@/shared/hooks/useActions";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { modalSelectors } from "@/entities/modal/model/store/modalSlice";
import {
  TypeUpsertFormSchema,
  UpsertFormSchema,
} from "../schemes/upsertServerSchema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { ServerUpsertForm } from "./serverUpsertForm";
import { useCreateServer } from "../hooks/useCreateServer";

export const ServerCreateModal = () => {
  const isOpen = useAppSelector(modalSelectors.isOpen);
  const selectType = useAppSelector(modalSelectors.selectType);

  const { toggleModal } = useActions();

  const { mutate, isPending } = useCreateServer();

  const form = useForm<TypeUpsertFormSchema>({
    resolver: zodResolver(UpsertFormSchema),
    defaultValues: {
      name: "",
      icon: "",
    },
  });

  const { isModalOpen, onClose } = useMemo(() => {
    return {
      isModalOpen: isOpen && selectType === "createServer",
      onClose: () => {
        form.reset();
        toggleModal(false);
      },
    };
  }, [form, toggleModal, isOpen, selectType]);

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent className="bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg shadow-2xl mx-auto overflow-hidden">
        <DialogHeader className="pt-4 px-6 pb-2">
          <DialogTitle className="text-2xl text-center text-white font-bold">
            Создайте свой сервер
          </DialogTitle>
          <DialogDescription className="text-center text-zinc-400 text-[13px]">
            Ваш сервер - это место, где вы можете тусоваться со своими друзьями,
            проводить бизнес встречи. Создайте сервер и начните общаться.
          </DialogDescription>
        </DialogHeader>
        {isModalOpen && (
          <ServerUpsertForm
            isPending={isPending}
            form={form}
            onMutate={mutate}
            onEvent={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
