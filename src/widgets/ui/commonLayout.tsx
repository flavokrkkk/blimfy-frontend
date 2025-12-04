import { FC, PropsWithChildren } from "react";

export const CommonLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="bg-gray-mode-100 overflow-hidden h-full text-white">
      {children}
    </div>
  );
};
