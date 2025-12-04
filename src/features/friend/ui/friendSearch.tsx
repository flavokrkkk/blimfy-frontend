import { useState } from "react";
import { FriendInput } from "./friendInput";

export const FriendSearch = () => {
  const [username] = useState("");

  return (
    <div className="w-full h-full p-3 px-7 py-4 flex flex-col space-y-4">
      <div className="space-y-1 text-zinc-300">
        <h2 className="text-xl font-semibold">Добавить в друзья</h2>
        <p className="text-sm">
          Вы можете добавить друзей по имени пользователя в Blimfy.
        </p>
      </div>

      <div className="mb-4">
        <FriendInput
          value={username}
          onChange={() => {}}
          onSendRequest={() => {}}
        />
      </div>
    </div>
  );
};
