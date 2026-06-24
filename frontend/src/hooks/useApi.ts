'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/api';

export function useApi<T>(
  key: string[],
  url: string,
  options?: any,
) {
  return useQuery<T>({
    queryKey: key,
    queryFn: async () => {
      const response = await apiClient.get(url);
      return response.data;
    },
    ...options,
  });
}

export function useApiMutation<T>(
  method: 'post' | 'put' | 'patch' | 'delete',
  url: string,
) {
  const queryClient = useQueryClient();

  return useMutation<T, Error, any>({
    mutationFn: async (data) => {
      const response = await apiClient[method](url, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });
}
