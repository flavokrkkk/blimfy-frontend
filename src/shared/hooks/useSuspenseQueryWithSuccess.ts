import {
  useQuery,
  UseQueryOptions,
  useSuspenseQuery,
  UseSuspenseQueryOptions,
} from "@tanstack/react-query";
import { useEffect } from "react";

export const useSuspenseQueryWithSuccess = <TData, TError>(
  options: UseSuspenseQueryOptions<TData, TError> & {
    onSuccess?: (data: TData) => void;
  }
) => {
  const { onSuccess, ...queryOptions } = options;
  const query = useSuspenseQuery(queryOptions);

  useEffect(() => {
    if (query.data && onSuccess) {
      onSuccess(query.data);
    }
  }, [query.data, onSuccess]);

  return query;
};

export const useQueryWithSuccess = <TData, TError>(
  options: UseQueryOptions<TData, TError> & {
    onSuccess?: (data: TData) => void;
  }
) => {
  const { onSuccess, ...queryOptions } = options;
  const query = useQuery(queryOptions);

  useEffect(() => {
    if (query.data && onSuccess) {
      onSuccess(query.data);
    }
  }, [query.data, onSuccess]);

  return query;
};
