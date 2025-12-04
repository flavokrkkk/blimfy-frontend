import { UseFormReturn } from "react-hook-form";

type Props = {
  form: UseFormReturn<any>;
  onSubmit: (data: any) => void;
};

export const useChatKeyEvent = ({ form, onSubmit }: Props) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const textarea = e.currentTarget;

    const updateValue = (newValue: string, cursorPos: number) => {
      form.setValue("content", newValue, { shouldDirty: true });

      setTimeout(() => {
        textarea.style.height = "auto";
        textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;

        textarea.selectionStart = textarea.selectionEnd = cursorPos;
      }, 0);
    };

    if (e.key === "Enter") {
      if (!e.ctrlKey && !e.shiftKey) {
        e.preventDefault();
        textarea.style.height = "auto";
        form.handleSubmit(onSubmit)();
      } else if (e.ctrlKey) {
        e.preventDefault();
        const startPos = textarea.selectionStart;
        const endPos = textarea.selectionEnd;
        const newValue =
          textarea.value.substring(0, startPos) +
          "\n" +
          textarea.value.substring(endPos);

        updateValue(newValue, startPos + 1);
      }
    }
  };

  return { handleKeyDown };
};
