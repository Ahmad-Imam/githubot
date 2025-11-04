export default function Loading() {
  //  a custom loading component
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="border-primary h-12 w-12 animate-spin rounded-full border-4 border-t-transparent"></div>
      <p className="text-muted-foreground mt-2">Loading Dashboard...</p>
    </div>
  );
}
