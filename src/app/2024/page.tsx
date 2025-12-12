'use client';

import AOC2024Day01 from '@/app/2024/AOC2024Day01';
// import { AOC2024Day02 } from '@/app/advent-of-code/2024/AOC2024Day02';
// import { AOC2024Day03 } from '@/app/advent-of-code/2024/AOC2024Day03';

export default function AdventOfCode2024() {
  return (
    <div className="p-4 flex-grow">
      <div className="flex flex-col gap-y-3 items-center">
        <h1 className="text-4xl text-center mb-2 text-[#B57EDC] font-bold">
          Advent of Code 2024
        </h1>
        <a href="https://adventofcode.com/2024" target="_blank">AOC 2024 main page</a>
        <AOC2024Day01 />
        {/* <AOC2024Day02 /> */}
        {/* <AOC2024Day03 /> */}
      </div>
    </div>
  );
}