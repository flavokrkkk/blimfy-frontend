import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { useState, useRef, useEffect } from "react";

interface FriendInputProps {
  value: string;
  onChange: (value: string) => void;
  onSendRequest: () => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
  disabled?: boolean;
}

export const FriendInput = ({
  value,
  onChange,
  placeholder = "Вы можете добавить друзей по имени пользователя в Blimfy",
  className = "",
  autoFocus = false,
  onSendRequest,
  disabled,
}: FriendInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  return (
    <div className={`relative ${className}`}>
      <div
        className={`flex items-center px-3 py-1.5 bg-gray-mode-600 rounded-lg border transition-colors ${
          isFocused
            ? "border-indigo-600"
            : "border-gray-700 hover:border-gray-600"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        onClick={() => !disabled && inputRef.current?.focus()}
      >
        <Input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => !disabled && setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full border-0 px-0 bg-transparent outline-none text-gray-200 placeholder-gray-400 disabled:cursor-not-allowed"
        />

        <div className="flex items-center space-x-2 ml-2">
          <Button
            variant={"indigo"}
            size={"sm"}
            className="text-[13px]"
            onClick={onSendRequest}
            disabled={disabled || !value.trim()}
          >
            Отправить запрос дружбы
          </Button>
        </div>
      </div>
    </div>
  );
};
