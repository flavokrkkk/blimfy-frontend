import React, { PropsWithChildren } from "react";
import { useSettingToggle } from "../../hooks/useSettingToggle";

interface SettingToggleProps extends PropsWithChildren {
  className?: string;
}

export const SettingToggle = React.forwardRef<
  HTMLButtonElement,
  SettingToggleProps
>((props, ref) => {
  const { mergedProps } = useSettingToggle({});

  return (
    <button
      ref={ref}
      {...mergedProps}
      className={
        props.className
          ? `p-2  ${props.className}`
          : "p-2 bg-zinc-700/60 hover:bg-zinc-600 rounded-full w-14 h-14 flex items-center justify-center shadow-md  hover:scale-105 active:scale-95 transform transition-transform duration-100"
      }
    >
      {props.children}
    </button>
  );
});

SettingToggle.displayName = "SettingToggle";
