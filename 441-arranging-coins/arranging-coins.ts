function arrangeCoins(n: number): number {
    let rows = 0

    while (n >= rows + 1) {
        rows++
        n -= rows
    }

    return rows
}