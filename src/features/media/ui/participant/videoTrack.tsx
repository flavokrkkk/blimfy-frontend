import { RemoteTrackPublication } from "livekit-client";
import * as React from "react";
import type {
  ParticipantClickEvent,
  TrackReference,
} from "@livekit/components-core";
import * as useHooks from "usehooks-ts";
import { useEnsureTrackRef } from "@livekit/components-react";
import { useMediaTrackBySourceOrName } from "../../hooks/useMediaTrackBySourceOrName";

export interface VideoTrackProps
  extends React.VideoHTMLAttributes<HTMLVideoElement> {
  trackRef?: TrackReference;
  onTrackClick?: (evt: ParticipantClickEvent) => void;
  onSubscriptionStatusChanged?: (subscribed: boolean) => void;
  manageSubscription?: boolean;
}

export const VideoTrack: (
  props: VideoTrackProps & React.RefAttributes<HTMLVideoElement>
) => React.ReactNode = React.forwardRef<HTMLVideoElement, VideoTrackProps>(
  function VideoTrack(
    {
      onTrackClick,
      onClick,
      onSubscriptionStatusChanged,
      trackRef,
      manageSubscription,
      ...props
    }: VideoTrackProps,
    ref
  ) {
    const trackReference = useEnsureTrackRef(trackRef);

    const mediaEl = React.useRef<HTMLVideoElement>(null);
    React.useImperativeHandle(ref, () => mediaEl.current as HTMLVideoElement);

    const intersectionEntry = useHooks.useIntersectionObserver({
      root: mediaEl.current,
    });

    const [debouncedIntersectionEntry] = useHooks.useDebounceValue(
      intersectionEntry,
      3000
    );

    React.useEffect(() => {
      if (
        manageSubscription &&
        trackReference.publication instanceof RemoteTrackPublication &&
        debouncedIntersectionEntry?.isIntersecting === false &&
        intersectionEntry?.isIntersecting === false
      ) {
        trackReference.publication.setSubscribed(false);
        // trackReference.publication.setVideoQuality("")
        // console.log(VideoQuality);
      }
    }, [debouncedIntersectionEntry, trackReference, manageSubscription]);

    React.useEffect(() => {
      if (
        manageSubscription &&
        trackReference.publication instanceof RemoteTrackPublication &&
        intersectionEntry?.isIntersecting === true
      ) {
        trackReference.publication.setSubscribed(true);
        // trackReference.publication.setVideoQuality(VideoQuality.HIGH);
      }
    }, [intersectionEntry, trackReference, manageSubscription]);

    const {
      elementProps,
      publication: pub,
      isSubscribed,
    } = useMediaTrackBySourceOrName(trackReference, {
      element: mediaEl as React.RefObject<HTMLMediaElement>,
      props,
    });

    React.useEffect(() => {
      onSubscriptionStatusChanged?.(!!isSubscribed);
    }, [isSubscribed, onSubscriptionStatusChanged]);

    const clickHandler = (
      evt: React.MouseEvent<HTMLVideoElement, MouseEvent>
    ) => {
      onClick?.(evt);
      onTrackClick?.({ participant: trackReference?.participant, track: pub });
    };

    return (
      <video
        ref={mediaEl}
        {...elementProps}
        muted={true}
        onClick={clickHandler}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      ></video>
    );
  }
);
