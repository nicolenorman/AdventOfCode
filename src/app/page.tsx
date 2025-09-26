import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="p-4 flex-grow">
          <div className="flex flex-col gap-y-3 items-center">
            <h1 className="text-4xl text-center mb-2 text-[#B57EDC] font-bold">
              Advent of Code
            </h1>

            <a href="/2024">2024</a>
          </div>
        </div>
      </main>
    </div>
  );
}
