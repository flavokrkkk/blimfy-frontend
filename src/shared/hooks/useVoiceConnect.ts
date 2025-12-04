import qs from "query-string";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export const useVoiceConnect = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isVideo = searchParams.get("video");

  const handleVideoChange = () => {
    const url = qs.stringifyUrl(
      {
        url: pathname || "",
        query: {
          video: isVideo ? undefined : true,
        },
      },
      { skipNull: true }
    );

    navigate(url);
  };

  return {
    isVideo,
    handleVideoChange,
  };
};
