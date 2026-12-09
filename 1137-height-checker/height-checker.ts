function heightChecker(heights: number[]): number {
    
    const expected = heights.map(a => a).sort((a, b) => a - b)

    let nonMatch = 0
    for (let i = 0; i < heights.length; i++) {
        if (heights[i] !== expected[i]) {
            nonMatch++
        }
    }

    return nonMatch
};