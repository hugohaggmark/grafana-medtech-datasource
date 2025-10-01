import { useAsync } from 'react-use';
import { DataSource } from '../datasource';
import { Study } from '../types';

type UseStudiesResult = {
  studies: Study[];
  loading: boolean;
  error: string | null;
};

export function useStudies(datasource: DataSource | null): UseStudiesResult {
  const asyncState = useAsync(async () => {
    if (!datasource) {
      throw new Error('No datasource provided');
    }
    return await datasource.getStudies();
  }, [datasource]);

  return {
    studies: asyncState.value || [],
    loading: asyncState.loading,
    error: asyncState.error?.message || null,
  };
}
