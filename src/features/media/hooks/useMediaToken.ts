import { IChannel } from "@/entities/channel/types/types";
import { ICurrentUser } from "@/entities/user/types";
import { useActions } from "@/shared/hooks/useActions";
import { createLiveKitToken } from "@/shared/libs/utils/livekitToken";
import { useEffect, useState } from "react";

const tokenCache = new Map<
  string,
  { token: string; expiresAt: number; chatId: string; type: string }
>();

export const useMediaToken = (
  currentUser: ICurrentUser | undefined,
  channel: IChannel | undefined,
  type: "conversation" | "channel"
) => {
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { setSelectRoom, setCurrentUser } = useActions();
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!currentUser || !channel) return;
    const cacheKey = `${channel.id}-${channel.type}`;
    const cached = tokenCache.get(cacheKey);
    setSelectRoom(channel);
    setCurrentUser(currentUser);

    if (cached && cached.expiresAt > Date.now()) {
      setToken(cached.token);
      return;
    }

    (async () => {
      setIsLoading(true);
      setError(null);

      try {
        const requestData = {
          id: currentUser.id,
          image: "/images/blimfy-logo-v2.png",
          dominantImageColor: "#27272b",
        };
        const encodedUsername = encodeURIComponent(JSON.stringify(requestData));
        const token = await createLiveKitToken(
          import.meta.env.VITE_LIVEKIT_API_KEY,
          import.meta.env.VITE_LIVEKIT_API_SECRET,
          {
            canPublish: true,
            canSubscribe: true,
            identity: currentUser.username,
            metadata: encodedUsername,
            room: channel.id,
          }
        );

        const tokenData = {
          token: token,
          expiresAt: Date.now() + 3600 * 1000,
          chatId: channel.id,
          type,
        };
        tokenCache.set(cacheKey, tokenData);
        setToken(token);
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to get token"));
      } finally {
        setIsLoading(false);
      }
    })();
  }, [currentUser, channel]);

  return { token, isLoading, error };
};
