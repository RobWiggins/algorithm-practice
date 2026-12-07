function summaryRanges(nums: number[]): string[] {
    const outputArr: string[] = []
    let left = 0

    while (left < nums.length) {
        let right = left

        while (right + 1 < nums.length && nums[right + 1] === nums[right] + 1) {
            right++
        }

        outputArr.push(rangeToString(nums[left], nums[right]))
        left = right + 1
    }

    return outputArr
}

function rangeToString(start: number, end: number): string {
    if (start === end) {
        return `${start}`
    }

    return `${start}->${end}`
}