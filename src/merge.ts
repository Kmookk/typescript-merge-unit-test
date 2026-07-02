import RenderSearchTemplateApi from "@elastic/elasticsearch/lib/api/api/render_search_template.js";

function mergeTwoArrays(
    collection_1: number[],
    collection_3: number[]
): number[] {
    const result: number[] = [];
    let i = 0;
    let j = 0;

    while (i < collection_1.length && j < collection_3.length) {
        const left = collection_1[i];
        const right = collection_3[j];

        if (left === undefined || right === undefined) {
            break;
        }

        if (left<=right) {
            result.push(left);
            i++;
        } else {
            result.push(right);
            j++;
        }
    }

    while (i < collection_1.length) {
        const val = collection_1[i];
        if (val != undefined) {
            result.push(val);
        }
        i++;
    }

    while (j < collection_3.length) {
        const val = collection_3[j];
        if (val != undefined) {
            result.push(val);
        }
        j++;
    }
    return result;
}

function mergeTwoArrayswithDesc(
    collection_1: number[],
    collection_3: number[]
): number[] {
    const result: number[] = [];
    let i = 0;
    let j = collection_3.length - 1;

    while (i < collection_1.length && j >=0) {
        const left = collection_1[i];
        const right = collection_3[j];

        if (left === undefined || right === undefined) {
            break;
        }

        if (left<=right) {
            result.push(left);
            i++;
        } else {
            result.push(right);
            j--;
        }
    }

    while (i < collection_1.length) {
        const val = collection_1[i];
        if (val != undefined) {
            result.push(val);
        }
        i++;
    }

    while (j >= 0) {
        const val = collection_3[j];
        if (val != undefined) {
            result.push(val);
        }
        j--;
    }
    return result;
}

export function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[]
): number[] {
    let temp = mergeTwoArrays(collection_1, collection_3);
    let result = mergeTwoArrayswithDesc(temp, collection_2);

    return result;
}