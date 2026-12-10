function findErrorNums(nums: number[]): number[] {
    const seen = new Set<number>()
    let duplicate = 0
    let missing = 0

    for (let i = 0; i < nums.length; i++) {
        if (seen.has(nums[i])) {
            duplicate = nums[i]
        }

        seen.add(nums[i])
    }

    for (let i = 1; i <= nums.length; i++) {
        if (!seen.has(i)) {
            missing = i
            break
        }
    }

    return [duplicate, missing]
}