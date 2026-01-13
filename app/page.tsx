import { createServerSupabaseClient } from '@/lib/supabase-server'
import Image from "next/image";

export default async function Home() {
  const supabase = createServerSupabaseClient()

  // Example: Fetch data from a Supabase table
  // Uncomment and modify this when your database is set up
  // const { data, error } = await supabase
  //   .from('your_table_name')
  //   .select('*')
  //   .limit(10)

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Next.js + Supabase Starter
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Your Next.js app is now connected to Supabase. Configure your environment variables in{" "}
            <code className="font-mono text-sm bg-zinc-100 dark:bg-zinc-900 px-2 py-1 rounded">
              .env.local
            </code>{" "}
            to get started.
          </p>
          <div className="w-full p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-100">
              Next Steps:
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>Create a Supabase project at <a href="https://supabase.com" className="text-blue-600 dark:text-blue-400 hover:underline">supabase.com</a></li>
              <li>Add your Supabase URL and API key to <code className="font-mono bg-white dark:bg-black px-1 rounded">.env.local</code></li>
              <li>Create tables in your Supabase database</li>
              <li>Uncomment the example query in <code className="font-mono bg-white dark:bg-black px-1 rounded">app/page.tsx</code></li>
            </ol>
          </div>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://supabase.com/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Supabase Docs
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Next.js Docs
          </a>
        </div>
      </main>
    </div>
  );
}
