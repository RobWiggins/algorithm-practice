function maximumProduct(nums: number[]): number {
    nums.sort((a, b) => a - b)

    const n = nums.length
    const threeLargest = nums[n - 3] * nums[n - 2] * nums[n - 1]
    const twoSmallestAndLargest = nums[0] * nums[1] * nums[n - 1]

    return Math.max(threeLargest, twoSmallestAndLargest)
}