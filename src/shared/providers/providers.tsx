import { routes } from "@/pages/routes";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "../store";
import { queryClient } from "../api";
import { ViewerProvider } from "@/entities/viewer/model";

const Providers = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ViewerProvider>
          <RouterProvider router={routes} />
        </ViewerProvider>
      </Provider>
    </QueryClientProvider>
  );
};

export default Providers;
