function findContentChildren(g: number[], s: number[]): number {
    g.sort((a, b) => a - b)
    s.sort((a, b) => a - b)

    let contentCounter = 0
    let child = g.length - 1
    let cookie = s.length - 1

    while (child >= 0 && cookie >= 0) {
        if (s[cookie] >= g[child]) {
            contentCounter++
            cookie--
        }

        child--
    }

    return contentCounter

};