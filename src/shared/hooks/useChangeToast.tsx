import { useState } from "react";
import { toast } from "sonner";
import { CustomToast } from "../ui/customToast";

interface UseUnsavedChangesToastReturn {
  handleChangeViewToast: (params: {
    isValueChanged: boolean;
    newValue: string;
  }) => void;
  resetToastState: () => void;
}

export const useUnsavedChangesToast = (
  callbackFn: () => void,
  successCallbackFn: (newValue: string) => void
): UseUnsavedChangesToastReturn => {
  const [hasChanges, setHasChanges] = useState(false);
  const [toastId, setToastId] = useState<string | number | null>(null);

  const handleChangeViewToast = ({
    isValueChanged,
    newValue,
  }: {
    isValueChanged: boolean;
    newValue: string;
  }) => {
    if (toastId) {
      toast.dismiss(toastId);
      setToastId(null);
    }

    if (isValueChanged && !hasChanges) {
      const id = toast.custom(
        (t) => (
          <CustomToast
            message="Аккуратнее, вы не сохранили изменения!"
            onReset={() => {
              callbackFn();
              toast.dismiss(t);
              setHasChanges(false);
              setToastId(null);
            }}
            onDismiss={() => {
              successCallbackFn(newValue);
              toast.dismiss(t);
              setHasChanges(true);
              setToastId(null);
            }}
          />
        ),
        {
          id: "unsaved-changes-toast",
          duration: Infinity,
        }
      );

      setHasChanges(true);
      setToastId(id);
    } else if (!isValueChanged) {
      setHasChanges(false);
      setToastId(null);
    }
  };

  return {
    handleChangeViewToast,
    resetToastState: () => {
      if (toastId) toast.dismiss(toastId);
      setHasChanges(false);
      setToastId(null);
    },
  };
};
