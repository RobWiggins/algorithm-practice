function findDisappearedNumbers(nums: number[]): number[] {

    // nums.sort((a, b) => a - b)
    
    const numsSet = new Set(nums)

    const missing = []

    for (let i = 1; i <= nums.length; i++) {
        if (!numsSet.has(i)) {
            missing.push(i)
        }
    }

    return missing
};
