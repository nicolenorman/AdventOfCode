'use client';

import { useAdventOfCodeData } from '@/app/hooks/useAdventOfCodeData';
// import {
//   parseData,
//   groupByColumns,
//   getSimilarityScore,
// } from '@/app/util/aoc-functions';
import { DayWrapper } from '../components/DayWrapper';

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
      // <div>Day 1 Answer: {diff}</div>
       <DayWrapper day={1} year={2024}>
        <div>
          <section className="mb-2">
            <h3 className="text-xl">Part 1</h3>
            <p>Differences between columns: <span className="text-yellow-300">{diff}</span></p>
          </section>
          <section className="mb-2">
            <h3 className="text-xl">Part 2</h3>
            <p>
              {/* Similarity scores: {similarityScore1}, {similarityScore2} */}
            </p>
          </section>
        </div>
      </DayWrapper>
    );
}

export default AOC2024Day01;