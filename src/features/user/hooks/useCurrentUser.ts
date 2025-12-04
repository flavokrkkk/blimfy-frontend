import { getCurrentUser } from "@/entities/user/libs/userService";
import { useQueryWithSuccess } from "@/shared/hooks/useSuspenseQueryWithSuccess";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";

export const useCurrentUser = () => {
  useQueryWithSuccess({
    queryKey: [ECachedKeys.CURRENT_USER],
    queryFn: getCurrentUser,
  });
};
