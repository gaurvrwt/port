export function Tag({ children }: { children: string }) {
  return <span className="rounded-md border border-line px-3 py-1.5 text-sm text-muted">{children}</span>;
}
