import * as React from "react";
import type { Participant } from "livekit-client";
import { Track } from "livekit-client";
import type {
  ParticipantClickEvent,
  TrackReferenceOrPlaceholder,
} from "@livekit/components-core";
import "../styles/participiant.css";
import {
  isTrackReference,
  isTrackReferencePinned,
} from "@livekit/components-core";
import {
  FocusToggle,
  FocusToggleProps,
  LockLockedIcon,
  ParticipantContext,
  ParticipantName,
  TrackRefContext,
  useEnsureTrackRef,
  useFeatureContext,
  useFocusToggle,
  useIsEncrypted,
  useIsSpeaking,
  useMaybeLayoutContext,
  useMaybeParticipantContext,
  useMaybeTrackRefContext,
  useParticipantTile,
} from "@livekit/components-react";
import { HeadphoneOff, Monitor, ScreenShareIcon, Video } from "lucide-react";
import { TrackMutedIndicator } from "./trackMutedIndicator";
import { useActions } from "@/shared/hooks/useActions";
import { VideoTrack } from "./videoTrack";
import { ContextMenuLayout } from "../controls/contextMenuLayout";
import { TrackTrackReferenceOrPlaceholderWithId } from "../../libs/types";
import { AudioTrack } from "./audioTrack";
import { cn } from "@/shared";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomToolSliceSelectors } from "@/entities/mediaRoom/models/store/mediaRoomToolSlice";
import { Button } from "@/shared/ui/button";
import { UserAvatar } from "@/features/user/ui/userAvatar";

export function ParticipantContextIfNeeded(
  props: React.PropsWithChildren<{
    participant?: Participant;
  }>
) {
  const hasContext = !!useMaybeParticipantContext();
  return props.participant && !hasContext ? (
    <ParticipantContext.Provider value={props.participant}>
      {props.children}
    </ParticipantContext.Provider>
  ) : (
    <>{props.children}</>
  );
}

export function TrackRefContextIfNeeded(
  props: React.PropsWithChildren<{
    trackRef?: TrackReferenceOrPlaceholder;
  }>
) {
  const hasContext = !!useMaybeTrackRefContext();
  return props.trackRef && !hasContext ? (
    <TrackRefContext.Provider value={props.trackRef}>
      {props.children}
    </TrackRefContext.Provider>
  ) : (
    <>{props.children}</>
  );
}

export interface ParticipantTileProps
  extends React.HTMLAttributes<HTMLDivElement> {
  trackRef?: TrackReferenceOrPlaceholder;
  focusTrackPaticipantId?: string;
  onParticipantClick?: (event: ParticipantClickEvent) => void;
}

export const ParticipantTile: (
  props: ParticipantTileProps & React.RefAttributes<HTMLDivElement>
) => React.ReactNode = React.forwardRef<HTMLDivElement, ParticipantTileProps>(
  function ParticipantTile(
    {
      trackRef,
      focusTrackPaticipantId,
      children,
      style,
      onParticipantClick,
      ...htmlProps
    }: ParticipantTileProps,
    ref
  ) {
    const trackReference = useEnsureTrackRef(trackRef);
    const { setMemberInCurrentRoom } = useActions();
    const { elementProps } = useParticipantTile<HTMLDivElement>({
      htmlProps,
      disableSpeakingIndicator: true,
      onParticipantClick,
      trackRef: trackReference,
    });
    const isEncrypted = useIsEncrypted(trackReference.participant);
    const layoutContext = useMaybeLayoutContext();
    const isFocused =
      focusTrackPaticipantId ===
      (trackReference as TrackTrackReferenceOrPlaceholderWithId).id;
    const isSpeaking = useIsSpeaking(trackReference.participant);
    const isVideoOrShare = trackReference.source === Track.Source.ScreenShare;
    const audioMuted = useAppSelector(mediaRoomToolSliceSelectors.audioMuted);
    console.log(audioMuted);

    const {
      mergedProps: { onClick },
      inFocus,
    } = useFocusToggle({
      trackRef: trackReference,
      props: {
        ...(htmlProps as FocusToggleProps),
      },
    });

    const autoManageSubscription = useFeatureContext()?.autoSubscription;
    const handleSubscribe = React.useCallback(
      (subscribed: boolean) => {
        if (
          trackReference.source &&
          !subscribed &&
          layoutContext &&
          layoutContext.pin.dispatch &&
          isTrackReferencePinned(trackReference, layoutContext.pin.state)
        ) {
          layoutContext.pin.dispatch({ msg: "clear_pin" });
        }
      },
      [trackReference, layoutContext]
    );

    const metadata = React.useMemo(() => {
      if (trackReference.participant.metadata) {
        const jsonString = decodeURIComponent(
          trackReference.participant.metadata
        );

        const metadata = JSON.parse(jsonString);
        return metadata as {
          image: string;
          dominantImageColor: string;
          id: string;
        };
      }

      return {
        image: "",
        dominantImageColor: "",
        id: "",
      };
    }, [trackReference.participant.metadata]);

    // const { borderColor, darkerColor, lighterColor } = React.useMemo(() => {
    //   const dominantColor = tinycolor(metadata.dominantImageColor);
    //   return {
    //     darkerColor: dominantColor.darken(30).toString(),
    //     lighterColor: dominantColor.lighten(20).toString(),
    //     borderColor: dominantColor.lighten(40).toString(),
    //   };
    // }, [metadata.dominantImageColor]);

    React.useEffect(() => {
      if (trackReference.participant.identity && metadata.image) {
        setMemberInCurrentRoom({
          name: trackReference.participant.identity,
          image: metadata.image,
          dominantImageColor: metadata.dominantImageColor,
        });
      }
    }, [
      metadata.image,
      trackReference.participant.identity,
      metadata.dominantImageColor,
    ]);

    return (
      <div
        ref={ref}
        style={{
          position: "relative",
          cursor: "pointer",
          background: metadata.dominantImageColor,
          border:
            isSpeaking && trackReference.source !== Track.Source.ScreenShare
              ? `3px solid ${metadata.dominantImageColor}`
              : trackReference.source !== Track.Source.ScreenShare &&
                !isVideoOrShare
              ? "3px solid transparent"
              : "",
          borderRadius: "12px",
          transition: "border-color 0.3s ease",
          ...style,
        }}
        {...elementProps}
      >
        {isFocused && !isVideoOrShare && (
          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-[15px] flex items-center justify-center z-10">
            <Video className="h-8 w-8 md:h-10 md:w-10 text-zinc-300" />
          </div>
        )}
        {isFocused && isVideoOrShare && (
          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-[15px] flex items-center justify-center z-10">
            <Monitor className="h-8 w-8 md:h-10 md:w-10 text-zinc-300" />
          </div>
        )}

        {trackReference.source === Track.Source.ScreenShare &&
          !inFocus &&
          !trackReference.participant.isLocal && (
            <div className="absolute inset-0 bg-zinc-800 bg-opacity-90  flex items-center justify-center z-10">
              <Button
                variant="secondary"
                size="lg"
                className="rounded-3xl bg-zinc-600"
                onClick={onClick}
              >
                Смотреть стрим
              </Button>
            </div>
          )}
        <ContextMenuLayout participantId={metadata.id} track={trackReference}>
          <TrackRefContextIfNeeded trackRef={trackReference}>
            <ParticipantContextIfNeeded
              participant={trackReference.participant}
            >
              {children ?? (
                <>
                  {isTrackReference(trackReference) &&
                  (trackReference.publication?.kind === "video" ||
                    trackReference.source === Track.Source.Camera ||
                    trackReference.source === Track.Source.ScreenShare) ? (
                    <VideoTrack
                      trackRef={trackReference}
                      onSubscriptionStatusChanged={handleSubscribe}
                      manageSubscription={autoManageSubscription}
                    />
                  ) : (
                    isTrackReference(trackReference) && (
                      <AudioTrack
                        trackRef={trackReference}
                        onSubscriptionStatusChanged={handleSubscribe}
                      />
                    )
                  )}
                  <div className="lk-participant-placeholder">
                    <UserAvatar
                      src={metadata.image}
                      fallbackName={"flavorkkk"}
                      className={cn(
                        focusTrackPaticipantId
                          ? "md:h-16 md:w-16"
                          : "w-24 h-24 md:w-24 md:h-24 short-md:w-20 short-md:h-20 short-sm:w-14 short-sm:h-14"
                      )}
                    />
                  </div>
                  <div className="lk-participant-metadata">
                    <div
                      className={cn(
                        "flex items-center w-full justify-between ",
                        !focusTrackPaticipantId && "px-2 pb-2"
                      )}
                    >
                      {trackReference.source === Track.Source.Camera ? (
                        <>
                          {isEncrypted && (
                            <LockLockedIcon
                              style={{ marginRight: "0.25rem" }}
                            />
                          )}
                          {!focusTrackPaticipantId && (
                            <div
                              className="rounded-lg px-3 h-7 flex items-center"
                              style={{
                                background: metadata.dominantImageColor,
                              }}
                            >
                              <ParticipantName />
                            </div>
                          )}
                          {audioMuted ? (
                            <div
                              style={{
                                color: metadata.dominantImageColor,
                                background: `radial-gradient(circle at center, ${metadata.dominantImageColor} 0%, ${metadata.dominantImageColor} 150%)`,
                              }}
                              className="rounded-full h-7 px-1 flex items-center  bg-zinc-700"
                            >
                              <HeadphoneOff className="w-5 h-5 cursor-pointer" />
                            </div>
                          ) : (
                            <TrackMutedIndicator
                              trackRef={{
                                participant: trackReference.participant,
                                source: Track.Source.Microphone,
                              }}
                              style={{
                                // color: metadata.dominantImageColor,
                                color: "gray",
                                background: "#1a1a1e",
                                // background: `radial-gradient(circle at center, ${metadata.dominantImageColor} 0%, ${metadata.dominantImageColor} 150%)`,
                              }}
                              show={"muted"}
                            />
                          )}
                        </>
                      ) : (
                        <>
                          {!isFocused && (
                            <ScreenShareIcon
                              style={{ marginRight: "0.25rem" }}
                            />
                          )}
                          <ParticipantName />
                        </>
                      )}
                    </div>
                    {/* <ConnectionQualityIndicator className="lk-participant-metadata-item" /> */}
                  </div>
                </>
              )}
              {!isFocused && <FocusToggle trackRef={trackReference} />}
            </ParticipantContextIfNeeded>
          </TrackRefContextIfNeeded>
        </ContextMenuLayout>
      </div>
    );
  }
);
