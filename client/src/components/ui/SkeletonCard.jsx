const SkeletonCard = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="h-44 animate-shimmer bg-gradient-to-r from-surface via-surface-2 to-surface bg-[length:200%_100%]" />
      <div className="space-y-2 p-4">
        <div className="h-4 w-2/3 animate-pulse rounded bg-surface-2" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-surface-2" />
        <div className="h-9 w-full animate-pulse rounded bg-surface-2" />
      </div>
    </div>
  );
};

export default SkeletonCard;

