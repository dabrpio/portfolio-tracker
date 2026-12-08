import { useQuery } from '@tanstack/react-query';

import { getPositions } from '../api/positions.api';
import { useAuth } from '@/features/auth/use-auth';

export function usePositions(accountId?: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['positions', user?.uid, accountId || 'all'],
    queryFn: () => getPositions(accountId),
    enabled: !!user,
  });
}
