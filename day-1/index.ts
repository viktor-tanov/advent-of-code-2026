import fs from "fs";

const input = fs.readFileSync("input.txt").toString().split('\r\n');

const map: Record<string, number> = {};
for(const id of input) {
    map[id] = map[id] + 1 || 1;
}

// Part 1 sort by b[1] - a[1] for the most and for Part 2 sort by a[1] - b[1] for the least;
const [a, b, c] = Object.entries(map).sort((a, b) => a[1] - b[1]).slice(0, 3).map(i => Number(i[0]))

console.log(a * b * c);