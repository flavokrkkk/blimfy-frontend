import { AccessToken } from "./livekitAccessToken";

export const createLiveKitToken = (
  apiKey: string,
  apiSecret: string,
  options: {
    identity: string;
    metadata?: string;
    room: string;
    canPublish: boolean;
    canSubscribe: boolean;
  }
) => {
  const at = new AccessToken(apiKey, apiSecret, {
    identity: options.identity,
    metadata: options.metadata,
  });

  at.addGrant({
    room: options.room,
    roomJoin: true,
    canPublish: options.canPublish,
    canSubscribe: options.canSubscribe,
  });

  return at.toJwt();
};
