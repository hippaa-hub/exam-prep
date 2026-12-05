// Two practice tests in the guide's format: "Your test will have four parts: maps, artifacts, written sources
// and open questions." Each paper has questions from all four parts, written in full sentences, like the test.
import type { MockExam } from '../../content/types';

export const mocks: MockExam[] = [
  {
    id: 'mock-1', title: 'Mock Test 1', minutes: 40,
    // Map · Artifacts · Written sources · Open questions
    partA: ['w-map', 'w-skull', 'w-cup', 'w-stele', 'w-strabo', 'w-source-c', 'w-dmanisi', 'w-bronze', 'w-persia', 'w-pharnavaz', 'w-friend', 'w-trade'],
    partB: [],
  },
  {
    id: 'mock-2', title: 'Mock Test 2', minutes: 40,
    partA: ['w-rivers', 'w-jar', 'w-tetri', 'w-amphora', 'w-herodotus', 'w-steps', 'w-neolithic', 'w-kurgans', 'w-king', 'w-care'],
    partB: [],
  },
];
