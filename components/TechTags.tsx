// The tech stack as a row of small glass pills, matching the nav. No shadow,
// so they read as labels, not buttons.
export function TechTags({ tags }: { tags: string[] }) {
  return (
    <span className="mt-2 flex flex-wrap gap-2 text-sm font-normal text-muted-foreground">
      {tags.map((tag) => (
        <span key={tag} className="glass rounded-full border px-3 py-1">
          {tag}
        </span>
      ))}
    </span>
  );
}
