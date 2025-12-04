import * as React from "react";
import { useMediaTrackBySourceOrName } from "../../hooks/useMediaTrackBySourceOrName";
import type { TrackReference } from "@livekit/components-core";
import { log } from "@livekit/components-core";
import { RemoteAudioTrack, RemoteTrackPublication } from "livekit-client";
import { useEnsureTrackRef } from "@livekit/components-react";

export interface AudioTrackProps
  extends React.AudioHTMLAttributes<HTMLAudioElement> {
  trackRef?: TrackReference;
  onSubscriptionStatusChanged?: (subscribed: boolean) => void;
  volume?: number;
  muted?: boolean;
}

export const AudioTrack: (
  props: AudioTrackProps & React.RefAttributes<HTMLAudioElement>
) => React.ReactNode = React.forwardRef<HTMLAudioElement, AudioTrackProps>(
  function AudioTrack(
    {
      trackRef,
      onSubscriptionStatusChanged,
      volume,
      ...props
    }: AudioTrackProps,
    ref
  ) {
    const trackReference = useEnsureTrackRef(trackRef);

    const mediaEl = React.useRef<HTMLAudioElement>(null);
    React.useImperativeHandle(ref, () => mediaEl.current as HTMLAudioElement);

    const {
      elementProps,
      isSubscribed,
      track,
      publication: pub,
    } = useMediaTrackBySourceOrName(trackReference, {
      element: mediaEl as React.RefObject<HTMLMediaElement>,
      props,
    });

    React.useEffect(() => {
      onSubscriptionStatusChanged?.(!!isSubscribed);
    }, [isSubscribed, onSubscriptionStatusChanged]);

    React.useEffect(() => {
      if (track === undefined || volume === undefined) {
        return;
      }
      if (track instanceof RemoteAudioTrack) {
        track.setVolume(volume);
      } else {
        log.warn("Volume can only be set on remote audio tracks.");
      }
    }, [volume, track]);

    React.useEffect(() => {
      if (pub === undefined || props.muted === undefined) {
        return;
      }
      if (pub instanceof RemoteTrackPublication) {
        pub.setEnabled(!props.muted);
      } else {
        log.warn("Can only call setEnabled on remote track publications.");
      }
    }, [props.muted, pub, track]);

    return <audio ref={mediaEl} {...elementProps} />;
  }
);
