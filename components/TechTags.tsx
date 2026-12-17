// The tech stack as a row of pills.
export function TechTags({ tags }: { tags: string[] }) {
  return (
    <span className="mt-2 flex flex-wrap gap-2 text-sm font-normal text-muted-foreground">
      {tags.map((tag) => (
        <span key={tag} className="rounded-full border px-3 py-1">
          {tag}
        </span>
      ))}
    </span>
  );
}
