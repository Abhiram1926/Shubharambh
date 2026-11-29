import { CardSkeletonGrid, EmptyState, ErrorState } from './States';

/**
 * Renders loading / error / empty / content states for data from useAsyncData.
 * Keeps every list on the site consistent.
 */
export default function AsyncContent({ isLoading, error, data, onRetry, skeleton, emptyTitle, emptyMessage, children }) {
  if (isLoading) return skeleton || <CardSkeletonGrid />;
  if (error) return <ErrorState message={error.message} onRetry={onRetry} />;
  if (!data || (Array.isArray(data) && data.length === 0)) {
    return <EmptyState title={emptyTitle} message={emptyMessage} />;
  }
  return children(data);
}
