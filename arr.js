console.log("Array in JavaScript");

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity)
console.log(real_another_array);

const mixArray = [1,,2,3,4,[5,6,7,8],9,10,[11,12,13,[14],15]]
console.log(mixArray);

console.log("flat Array");

const realMixArray = mixArray.flat(Infinity)
console.log(realMixArray);



console.log(Array.isArray("faisal"))
console.log(Array.from("faisal"))

