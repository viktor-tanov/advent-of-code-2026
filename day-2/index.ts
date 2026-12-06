const pattern = 'roygbv';
const patternSteps: Record<string, number> = {
    'ro': 1,
    'ry': 2,
    'rg': 3,
    'rb': 4,
    'rv': 5,
    'rr': 6,

    'oy': 1,
    'og': 2,
    'ob': 3,
    'ov': 4,
    'or': 5,
    'oo': 6,

    'yg': 1,
    'yb': 2,
    'yv': 3,
    'yr': 4,
    'yo': 5,
    'yy': 6,

    'gb': 1,
    'gv': 2,
    'gr': 3,
    'go': 4,
    'gy': 5,
    'gg': 6,

    'bv': 1,
    'br': 2,
    'bo': 3,
    'by': 4,
    'bg': 5,
    'bb': 6,

    'vr': 1,
    'vo': 2,
    'vy': 3,
    'vg': 4,
    'vb': 5,
    'vv': 6
}
let input = 'brrgoooogrovgvrovoobovrrorogbbvbovrvvoobgvobrvorgbvorgbvooorrbbvbboorvrbrbbgoogorvogrgvvobvbovogvrogooobbgoggroorrobrvobvbborbboovobvgvgvobovrrovvgggrorobvrggorgoggrrovobgrborrorggrgvoborrbggvorgvgooobooogbrrgvvvgbovvbgrgobrvvogbrvvoggvgogbogbogvbrvorbvorvoobobvgobvgbvrgorbobrogggrgogovrobbrgrgrgogbgogvovbvboorgbvgbvvbogvrgggvorvoggvbrrrrgbvbgbboobborbovgogvoobgbgrborgooogvvrrbvovobbvgvgvbovovgbrvbggvrogrovvbgbvbgobobbrbrorrbobvbbgorogggoggggovrbbobvvrvvbbrogobgvrvrbrvgvvggoorrbbogbvrrrbbogrggoborgrobvoobbgvbgbgogvvbvbvbvrrvorbrbbbggvgbggggbvobobogrvvbrgrobvvgoggbbvrgbbrogrooobvoogoovbvovbvobovbgoobvogvovborvrvrorgooorbogggoooggogbrvvgovrbbvborovbbvrrbvvgoggrgvoggbrbobgoggorgbgvgggooovooroorobgooggbobogvoooggogorggorgovgovgoboooggbgoggbgogobrggrovgbrovrgvovvvorogoobgovbrvvogbvbrgborooogrbbovgrbborvorgvgbbooogrvgborvbgvvvrrboorggoggrorogbvroggobovvgbgvvbgrvrobovvrggbovvvrobboogovvgbgogvgbbgobbbbgbg';

let currentIndex = 0;
// r + b = 'rb' => 4 -> currentIndex += 4; b + r = 'br' => 2 -> currentIndex = (currentIndex + 2)%6
pattern[currentIndex] + input[0]
let distance = 0;
for(const c of input) {
    let steps = patternSteps[pattern[currentIndex] + c];
    distance += steps;
    currentIndex = (currentIndex + steps) % 6;
}
console.log(distance);

const bestPattern: Record<string, number> = {
    r: 0,
    v: 1,
    b: 2,
    g: 3,
    y: 4,
    o: 5
};
input = input.split('').sort((a, b) => {
    return (bestPattern[a]) - (bestPattern[b])
}).join('')

currentIndex = 0;
pattern[currentIndex] + input[0]
distance = 0;
for(const c of input) {
    let steps = patternSteps[pattern[currentIndex] + c];
    distance += steps;
    currentIndex = (currentIndex + steps) % 6;
}
console.log(distance);