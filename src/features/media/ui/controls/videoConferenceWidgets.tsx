import {
  MessageDecoder,
  MessageEncoder,
  MessageFormatter,
  WidgetState,
} from "@livekit/components-react";
import React from "react";
import { Chat } from "../prefabs/mediaChatRoom";

export const VideoConferenceWidgets: React.FC<{
  widgetState: WidgetState;
  chatMessageFormatter?: MessageFormatter;
  chatMessageEncoder?: MessageEncoder;
  chatMessageDecoder?: MessageDecoder;
  SettingsComponent: React.ComponentType | undefined;
}> = ({
  widgetState,
  chatMessageFormatter,
  chatMessageEncoder,
  chatMessageDecoder,
  SettingsComponent,
}) => {
  return (
    <React.Fragment>
      <Chat
        style={{ display: widgetState.showChat ? "grid" : "none" }}
        messageFormatter={chatMessageFormatter}
        messageEncoder={chatMessageEncoder}
        messageDecoder={chatMessageDecoder}
      />
      {SettingsComponent && (
        <div
          className="lk-settings-menu-modal"
          style={{ display: widgetState.showSettings ? "block" : "none" }}
        >
          <SettingsComponent />
        </div>
      )}
    </React.Fragment>
  );
};
