function tentukanPredikat(ipk) {
    if (ipk >=3.5) return 'cumlaude';
    if (ipk >=3.0) return 'sangat memuaskan';
    return 'memuaskan';
}

console.log(tentukanPredikat(3.1));
console.log(tentukanPredikat(3.95));