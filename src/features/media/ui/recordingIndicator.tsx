import { useIsRecording } from "@livekit/components-react";
import { Circle } from "lucide-react";
import * as React from "react";

export function RecordingIndicator() {
  const isRecording = useIsRecording();
  const [wasRecording, setWasRecording] = React.useState(false);

  React.useEffect(() => {
    if (isRecording !== wasRecording) {
      setWasRecording(isRecording);
      if (isRecording) {
        window.alert("This meeting is being recorded");
      }
    }
  }, [isRecording]);

  return (
    <div className="flex items-center ml-auto">
      <Circle className="h-2 w-2 fill-red-500 text-red-500 animate-pulse mr-1.5" />
      <span className="text-red-500 text-xs font-medium">REC</span>
    </div>
  );
}
