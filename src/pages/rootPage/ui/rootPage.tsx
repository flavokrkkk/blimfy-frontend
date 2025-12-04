import { FallbackChannel } from "@/features/fallback/ui/fallbackChannel";
import { AppProviders } from "@/shared/providers/appProviders";
import { Suspense } from "react";
import { Outlet } from "react-router-dom";

const RootPage = () => {
  return (
    <AppProviders>
      <div className="h-screen w-full relative flex flex-col justify-between">
        <Suspense fallback={<FallbackChannel />}>
          <div className="relative z-10 flex-1 overflow-auto">
            <Outlet />
          </div>
        </Suspense>
      </div>
    </AppProviders>
  );
};

export default RootPage;
