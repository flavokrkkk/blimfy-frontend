import { useCopied } from "@/shared/hooks/useCopied";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/shared/ui/contextMenu";
import { Copy, Edit2, Pin, Reply, Trash2 } from "lucide-react";
import { FC, PropsWithChildren } from "react";

interface IChatMessageMenu {
  content: string;
  isCanEdit: boolean;
  deleteAction: () => void;
  editAction: () => void;
  pinnedAction: () => void;
}

export const ChatMessageMenu: FC<PropsWithChildren & IChatMessageMenu> = ({
  children,
  content,
  pinnedAction,
  deleteAction,
  editAction,
}) => {
  const { handleCopyClick } = useCopied();

  const copiedAction = () => handleCopyClick(content);

  return (
    <ContextMenu>
      <ContextMenuTrigger className="h-full">{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-56 bg-gray-mode-600 text-zinc-300">
        <button className="w-full" onClick={pinnedAction}>
          <ContextMenuItem inset className="cursor-pointer font-medium">
            Закрепить
            <ContextMenuShortcut>
              <Pin className="h-4 w-4 rotate-45 text-zinc-300" />
            </ContextMenuShortcut>
          </ContextMenuItem>
        </button>
        <button className="w-full">
          <ContextMenuItem inset className="cursor-pointer font-medium">
            Ответить
            <ContextMenuShortcut>
              <Reply className="h-4 w-4 text-zinc-300" />
            </ContextMenuShortcut>
          </ContextMenuItem>
        </button>
        <button className="w-full" onClick={editAction}>
          <ContextMenuItem inset className="cursor-pointer font-medium">
            Изменить
            <ContextMenuShortcut>
              <Edit2 className="h-4 w-4 text-zinc-300" />
            </ContextMenuShortcut>
          </ContextMenuItem>
        </button>
        <button className="w-full">
          <ContextMenuItem
            inset
            className="cursor-pointer font-medium"
            onClick={copiedAction}
          >
            Копировать текст
            <ContextMenuShortcut>
              <Copy className="h-4 w-4 text-zinc-300" />
            </ContextMenuShortcut>
          </ContextMenuItem>
        </button>
        <ContextMenuSeparator className="bg-zinc-600" />
        <button className="w-full">
          <ContextMenuItem
            inset
            className="cursor-pointer text-destructive focus:text-destructive font-medium"
            onClick={deleteAction}
          >
            Удалить
            <ContextMenuShortcut>
              <Trash2 className="h-4 w-4 text-destructive focus:text-destructive" />
            </ContextMenuShortcut>
          </ContextMenuItem>
        </button>
      </ContextMenuContent>
    </ContextMenu>
  );
};
