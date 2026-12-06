function findLHS(nums: number[]): number {
    nums.sort((a, b) => a - b)

    let left = 0
    let historicMax = 0

    for (let right = 0; right < nums.length; right++) {
        while (nums[right] - nums[left] > 1) {
            left++
        }

        if (nums[right] - nums[left] === 1) {
            historicMax = Math.max(historicMax, right - left + 1)
        }
    }

    return historicMax
};