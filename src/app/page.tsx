import { SignInButton, SignUpButton, Show } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-50 dark:bg-black px-8">
      <div className="flex flex-col items-center gap-6 text-center max-w-xl">
        <h1 className="text-5xl font-bold tracking-tight text-black dark:text-white">
          Your Lifting Diary
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Track your workouts, monitor your progress, and reach your goals.
        </p>
        <Show when="signed-out">
          <div className="flex gap-3 mt-2">
            <SignUpButton mode="modal">
              <button className="px-6 py-3 text-sm font-medium rounded-full bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                Get started
              </button>
            </SignUpButton>
            <SignInButton mode="modal">
              <button className="px-6 py-3 text-sm font-medium rounded-full border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors">
                Sign in
              </button>
            </SignInButton>
          </div>
        </Show>
      </div>
    </main>
  );
}
