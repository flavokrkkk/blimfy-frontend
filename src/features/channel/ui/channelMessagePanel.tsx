import { FC } from "react";
import { Edit2, Trash2, MoreVertical, Reply, Pin, Copy } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/shared/ui/dropdownMenu";
import { Button } from "@/shared/ui/button";
import { useCopied } from "@/shared/hooks/useCopied";

interface IMessagePanel {
  content: string;
  isCanEdit: boolean;
  pinnedAction: () => void;
  deleteAction: () => void;
  editAction: () => void;
}

export const MessagePanel: FC<IMessagePanel> = ({
  content,
  deleteAction,
  pinnedAction,
  editAction,
}) => {
  const { handleCopyClick } = useCopied();

  const copiedAction = () => handleCopyClick(content);

  return (
    <div className="flex items-center border border-zinc-700 gap-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-4 right-4 bg-gray-mode-600 rounded-lg shadow-sm p-1">
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
        onClick={pinnedAction}
      >
        <Pin className="h-4 w-4 rotate-45" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
      >
        <Reply className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
        onClick={editAction}
      >
        <Edit2 className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
        onClick={deleteAction}
      >
        <Trash2 className="h-4 w-4" />
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-zinc-300 hover:bg-gray-mode-200"
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-56 bg-gray-mode-600 rounded-lg"
        >
          <DropdownMenuItem
            className="text-zinc-300 flex justify-between font-medium"
            onClick={pinnedAction}
          >
            <span>Закрепить</span>
            <Pin className="h-4 w-4 rotate-45" />
          </DropdownMenuItem>
          <DropdownMenuItem className="text-zinc-300 flex justify-between font-medium">
            <span>Ответить</span>
            <Reply className="h-4 w-4" />
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={editAction}
            className="text-zinc-300 flex justify-between"
          >
            <span>Изменить</span>
            <Edit2 className="h-4 w-4" />
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={copiedAction}
            textValue={content}
            className="text-zinc-300 flex justify-between font-medium"
          >
            <span>Копировать текст</span>
            <Copy className="h-4 w-4" />
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem
            onClick={deleteAction}
            className="text-destructive focus:text-destructive flex justify-between font-medium"
          >
            <span>Удалить</span>
            <Trash2 className="h-4 w-4" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
