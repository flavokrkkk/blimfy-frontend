import { cn } from "../libs";

export const CharacterCounter = ({ value }: { value: string }) => {
  const limit = 1000;
  const isOverLimit = value.length > limit;

  return (
    <div
      className={cn(
        "absolute right-3 bottom-2 text-xs",
        isOverLimit ? "text-red-500" : "text-zinc-500"
      )}
    >
      <span className={cn(isOverLimit ? "font-bold" : "")}>{value.length}</span>
      <span className="text-zinc-500">/{limit}</span>
    </div>
  );
};
