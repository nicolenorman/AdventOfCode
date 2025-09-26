'use client';

import { useAdventOfCodeData } from '@/app/hooks/useAdventOfCodeData';
// import {
//   parseData,
//   groupByColumns,
//   getSimilarityScore,
// } from '@/app/util/aoc-functions';
// import { DayWrapper } from '@/ui/aoc-components/DayWrapper';

// https://adventofcode.com/2024/day/1
function AOC2024Day01 () {
  const { data, loading, error } = useAdventOfCodeData(2024, 1);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  // Split rows and filter out empty lines
  const rows = data.trim().split("\n");

  // Prepare arrays
  const col1: number[] = [];
  const col2: number[] = [];

  // Populate arrays
  rows.forEach(row => {
    const [a, b] = row.trim().split(/\s+/); // split by whitespace
    col1.push(Number(a));
    col2.push(Number(b));
  });

  col1.sort();
  col2.sort();

  let diff = 0;

  col1.forEach((num, i) => {
    if (col2[i]) {
      diff += Math.abs(col1[i] - col2[i]);
    }
  });

  return (
      <div>Day 1 Answer: {diff}</div>
    );
}

export default AOC2024Day01;