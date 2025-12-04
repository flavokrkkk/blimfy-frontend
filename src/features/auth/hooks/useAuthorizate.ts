import { authorizate } from "@/entities/auth/libs/authService";
import { ISignInDto } from "@/entities/auth/types/types";
import { setAccessToken } from "@/entities/token/libs/tokenService";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export const useAuthorizate = () => {
  const navigate = useNavigate();

  const { isPending, mutate } = useMutation({
    mutationKey: ["auth-authorizate"],
    mutationFn: ({ mutateDto }: { mutateDto: ISignInDto }) =>
      authorizate(mutateDto),

    onSuccess: (data) => {
      if (data.token) {
        setAccessToken(data.token);
        navigate(
          `/${ERouteNames.CHANNELS_ROUTE}/${ERouteNames.ME_ROUTE}/${ERouteNames.FRIEND_ROUTE}`
        );
      }
    },
  });

  return {
    isPending,
    mutate,
  };
};
