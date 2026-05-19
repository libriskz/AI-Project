export default function Loading() {
  return (
    <main className="min-h-screen bg-background px-4 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 h-10 w-44 animate-pulse rounded-full bg-white/10" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="h-16 max-w-xl animate-pulse rounded-lg bg-white/10" />
            <div className="mt-5 h-16 max-w-lg animate-pulse rounded-lg bg-white/10" />
            <div className="mt-8 h-12 w-48 animate-pulse rounded-full bg-white/10" />
          </div>
          <div className="h-96 animate-pulse rounded-lg border border-white/10 bg-white/[0.06]" />
        </div>
      </div>
    </main>
  );
}
