import { ChatToggleProps, useChatToggle } from "@livekit/components-react";
import * as React from "react";

export const ChatToggle: (
  props: ChatToggleProps & React.RefAttributes<HTMLButtonElement>
) => React.ReactNode = React.forwardRef<HTMLButtonElement, ChatToggleProps>(
  function ChatToggle(props: ChatToggleProps, ref) {
    const { mergedProps } = useChatToggle({ props });

    return (
      <button ref={ref} {...mergedProps} className="p-2 ">
        {props.children}
      </button>
    );
  }
);
