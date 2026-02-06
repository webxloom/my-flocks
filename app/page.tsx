import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        My-Flocks
        <button className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-red-600">
          Get Started
        </button>
      </main>
    </div>
  );
}
