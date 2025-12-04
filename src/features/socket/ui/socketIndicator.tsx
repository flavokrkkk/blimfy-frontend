import { Badge } from "@/shared/ui/badge";

export const SocketIndicator = () => {
  const isConnected = true;
  //   useAppSelector(socketSelectors.isConnected);
  // const socket = useAppSelector(socketSelectors.socket);

  if (!isConnected) {
    return (
      <Badge
        variant={"outline"}
        className="bg-yellow-600 text-white border-none"
      >
        Fallback: Polling every 1s
      </Badge>
    );
  }

  return (
    <Badge
      variant={"outline"}
      className="bg-emerald-600 text-white border-none"
    >
      Live: Real-time updates
    </Badge>
  );
};
