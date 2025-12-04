type FriendDividerProps = {
  visible: boolean;
};

export const FriendDivider = ({ visible }: FriendDividerProps) => (
  <div
    className={`px-2.5 transition-opacity duration-150 ${
      visible ? "opacity-100" : "opacity-0"
    }`}
  >
    <div className="bg-gray-mode-600 h-px" />
  </div>
);
