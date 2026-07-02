# TypeScript Merge Unit Test

This project implements a merge function in TypeScript that merges three sorted arrays into one ascending sorted array without using any built-in sort function.

## Requirements

- Node.js (v18 or later recommended)
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/Kmookk/typescript-merge-unit-test.git
cd typescript-merge-unit-test
```

Install dependencies:

```bash
npm install
```

## Run the Program

```bash
npm start
```

## Build the Project

```bash
npm run build
```

## Run Unit Tests

```bash
npm test
```

## Project Structure

```text
src/
 └── merge.ts

test/
 └── merge.test.ts
```

## Algorithm

The solution uses the merge algorithm to combine three sorted arrays without using any built-in sort function.

- Time Complexity: **O(n + m + k)**
- Space Complexity: **O(n + m + k)**

## Example

Input

```text
collection_1 = [1, 3, 5]
collection_2 = [8, 6, 4]
collection_3 = [2, 7, 9]
```

Output

```text
[1, 2, 3, 4, 5, 6, 7, 8, 9]
```