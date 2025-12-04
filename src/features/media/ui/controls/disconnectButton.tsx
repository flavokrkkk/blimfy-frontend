import { cn } from "@/shared";
import * as React from "react";
import { useDisconnect } from "../../hooks/useDisconnect";
import TooltipAction from "@/shared/ui/tooltipAction";

export interface DisconnectButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  stopTracks?: boolean;
  selectRoomType: "" | "conversation" | "channel";
}

export const DisconnectButton: (
  props: DisconnectButtonProps & React.RefAttributes<HTMLButtonElement>
) => React.ReactNode = React.forwardRef<
  HTMLButtonElement,
  DisconnectButtonProps
>(function DisconnectButton(props: DisconnectButtonProps, ref) {
  const { handleDisconnect, disabled } = useDisconnect(
    props.selectRoomType,
    props
  );

  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    isClient && (
      <TooltipAction label="Отключиться" side="top">
        <button
          ref={ref}
          onClick={handleDisconnect}
          disabled={disabled}
          className={cn(
            "rounded-full w-14 h-14 flex items-center justify-center transition-colors shadow-md",
            "hover:scale-105 active:scale-95 transform transition-transform duration-100 bg-red-500 text-[#43b581] hover:bg-red-600"
          )}
        >
          {props.children}
        </button>
      </TooltipAction>
    )
  );
});
