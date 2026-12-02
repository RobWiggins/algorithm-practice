function countSegments(s: string): number {

    if (s === '') {
        return 0
    }

    return s.split(' ').filter(word => word.length > 0).length;

};