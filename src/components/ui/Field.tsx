/** 다크 테마 입력 필드. en: 라벨 옆에 작게 병기하는 영어(외국인 안내용). */
export function Field({
  label,
  en,
  ...props
}: { label: string; en?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline gap-1.5 text-sm font-medium text-foreground/90">
        {label}
        {en && <span className="text-xs font-normal text-muted/70">{en}</span>}
      </span>
      <input
        {...props}
        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
      />
    </label>
  );
}
