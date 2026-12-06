function arrayPairSum(nums: number[]): number {
    nums.sort((a, b) => a - b)

    let runningSum = 0
    let idx = nums.length - 1

    while (idx >= 0) {
        runningSum += Math.min(nums[idx], nums[idx - 1])
        idx = idx - 2
    }

    return runningSum
};