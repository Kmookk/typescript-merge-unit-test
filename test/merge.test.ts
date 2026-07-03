import { describe, test, expect } from "vitest";
import { merge } from "../src/merge.js";

describe("merge", () => {
    test("should merge three sorted arrays in ascending order with same number of elements", () => {
        const result = merge(
            [1, 3, 5],
            [8, 6, 4],
            [2, 7, 9]
        );

        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    test("should merge three sorted arrays in ascending order with different number of elements", () => {
        const result = merge(
            [1, 3, 5],
            [8, 6],
            [2, 7, 9]
        );

        expect(result).toEqual([1, 2, 3, 5, 6, 7, 8, 9]);
            
    });

    test("should merge three sorted arrays in ascending order with different number of elements with 1 duplicate collection", () => {
        const result = merge(
            [1, 5, 5],
            [8, 6],
            [2, 7, 9]
        );

        expect(result).toEqual([1, 2, 5, 5, 6, 7, 8, 9]);
            
    });

    test("should merge three sorted arrays in ascending order with different number of elements with all duplicate number", () => {
        const result = merge(
            [1, 3, 5],
            [8, 5],
            [5, 7, 9]
        );

        expect(result).toEqual([1, 3, 5, 5, 5, 7, 8, 9]);
            
    });

    test("should return empty array when all collections are empty", () => {
        const result = merge([], [], []);

        expect(result).toEqual([]);

    });


    test("should handle an empty collection with MergeTwoArrays", () => {
        const result = merge(
            [],
            [8, 6, 4],
            [2, 7, 9]
        );

        expect(result).toEqual([2, 4, 6, 7, 8, 9]);
    });

    test("should handle an empty collection with MergeTwoArrayswithDesc", () => {
        const result = merge(
            [1, 3, 4],
            [],
            [2, 7, 9]
        );

        expect(result).toEqual([1, 2, 3, 4, 7, 9]);
    });

    test("should merge collections with one element each", () => {
        const result = merge(
            [2],
            [3],
            [1]
        );

        expect(result).toEqual([1, 2, 3]);
    });


    test("should merge collections with negative number", () => {
        const result = merge(
            [-5, -1],
            [2, -2],
            [-3, 0]
        );

        expect(result).toEqual([-5, -3, -2, -1, 0, 2]);
    });

    
    
});