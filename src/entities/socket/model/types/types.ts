export interface SocketSlice {
  socket: WebSocket | null;
  isConnected: boolean;
  error: string;
}
