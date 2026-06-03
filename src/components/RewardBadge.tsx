export function RewardBadge({ label = '+1 星星奖励' }: { label?: string }) {
  return (
    <div className="inline-flex animate-pop items-center gap-2 rounded-full bg-gradient-to-r from-amber-100 to-yellow-200 px-4 py-2 text-sm font-black text-amber-800 shadow-cartoon">
      <span className="animate-sparkle text-xl">⭐</span>
      {label}
    </div>
  );
}
