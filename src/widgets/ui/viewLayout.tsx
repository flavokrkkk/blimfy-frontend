import { SkeletonSidebar } from "@/features/fallback/ui/skeletonSidebar";
import { FC, JSX, PropsWithChildren } from "react";

interface IViewLayout {
  isLoading?: boolean;
  component: JSX.Element;
}

export const ViewLayout: FC<IViewLayout & PropsWithChildren> = ({
  isLoading,
  component,
  children,
}) => {
  return (
    <main className="md:pl-[72px] h-full">
      <div className="h-full flex">
        <div className="hidden md:flex h-full w-60 z-20 flex-col inset-y-0 fixed">
          <div className="flex flex-col h-full text-primary w-full bg-gray-mode-400">
            {isLoading ? <SkeletonSidebar /> : component}
          </div>
        </div>
        <div className="flex-1 h-full md:pl-60">{children}</div>
      </div>
    </main>
  );
};
