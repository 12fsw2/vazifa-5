// 1-masala
// function sortArray(arr) {
//   return arr.slice().sort((a, b) => a - b)
// }


// console.log(sortArray([5, 2, 4, 2, 8]));


// 2-masala
// function mostFrequent(arr) {
//   let map = {}, max = 0, res
//   for (let x of arr) {
//     map[x] = (map[x] || 0) + 1
//     if (map[x] > max) {
//       max = map[x]
//       res = x
//     }
//   }
//   return res;
// }

// console.log(mostFrequent([1, 3, 3, 6, 6, 6]));


// 3-masala
// function modifyOdds(arr) {
//   return arr.map(x => x % 2 !== 0 ? x * 2 : x)
// }


// console.log(modifyOdds([1, 2, 3, 4]));


// 4-masala
// function palindromes(arr) {
//   return arr.filter(w => w === w.split('').reverse().join(''))
// }


// console.log(palindromes(["hello", "car", "madam"]));


// 5-masala
// function twoTimesWords(text) {
//   let words = text.split(' ')
//   let map = {}
//   words.forEach(w => map[w] = (map[w] || 0) + 1)
//   return words.filter(w => map[w] === 2)
// }


// console.log(twoTimesWords("olma banan olma gilos banan shaftoli"));


// 6-masala
// function sortByLength(str) {
//   return str.split(' ').sort((a, b) => b.length - a.length)
// }


// console.log(sortByLength("salom javascript dunyo"));


// 7-masala
// function firstLetters(str) {
//   return str.split(' ').map(w => w[0]).join('')
// }


// console.log(firstLetters("salom dunyo javascript"));


// 8-masala
// function squareDigits(str) {
//   return str.replace(/\d/g, d => d * d)
// }


// console.log(squareDigits("a1b2c3"));


// 9-masala
// function vowelWords(text) {
//   return text.split(' ').filter(w => /^[aeiouAEIOU]/.test(w))
// }


// console.log(vowelWords("olma banan anor shaftoli uzum"));


// 10-masala
// function incrementDigits(str) {
//   return str.replace(/\d/g, d => +d + 1)
// }


// console.log(incrementDigits("a1b2c3"));


// 11-masala
// function reverseWordOrder(str) {
//   return str.split(' ').reverse().join(' ')
// }


// console.log(reverseWordOrder("men backend organyapman"));


// 12-masala
// function sameLengthPairs(str) {
//   let words = str.split(' ')
//   let count = 0
//   for (let i = 0; i < words.length; i++) {
//     for (let j = i + 1; j < words.length; j++) {
//       if (words[i].length === words[j].length) count++
//     }
//   }
//   return count;
// }


// console.log(sameLengthPairs("salom dunyo bola qalom"));


// 13-masala
// function diffArray(a, b) {
//   return a.filter(x => !b.includes(x))
// }


// console.log(diffArray([1, 2, 3, 4], [2, 4]));


// 14-masala
// function sortByFirstLetter(arr) {
//   return arr.slice().sort((a, b) => a[0].localeCompare(b[0]))
// }


// console.log(sortByFirstLetter(["banana", "apple", "cherry"]));


// 15-masala
// function countElements(arr) {
//   let res = {}
//   arr.forEach(x => res[x] = (res[x] || 0) + 1)
//   return Object.entries(res)
// }


// console.log(countElements(["a", "b", "a", "c", "b", "a"]));



// 1-masala
// function yigindi(arr) {
//   return arr
//     .filter(x => x > 0 && x % 2 === 0)
//     .map(x => x * x)
//     .reduce((a, b) => a + b, 0)
// }

// console.log(yigindi([1, -2, 3, 4, 6, -8]));


// 2-masala
// function tekshrish(arr1,arr2) {
//   for (let i = 0; i < arr1.length; i++) {
    
//     if (arr2.includes(arr1[i])) {
//          return false
//     }
//   }   
// return true

// }
// console.log(tekshrish([1,2,3],[4,5,9]));


// 4-masala
// function numberSplit(n) {
//   let a = Math.floor(n / 2)
//   let b = n - a
//   return [a, b]
// }

// console.log(numberSplit(4));
// console.log(numberSplit(10));
// console.log(numberSplit(11));
// console.log(numberSplit(-9));


// 5-masala
// function sortByLength(arr) {
//   return arr.slice().sort((a,b)=>a.length-b.length)
// }

// console.log(sortByLength(["a","ccc","dddd","bb"]));


// 6-masala
// function evenSortDouble(arr) {
//   return arr
//     .filter(x => x % 2 === 0)
//     .sort((a, b) => a - b)
//     .map(x => x * 2)
// }

// console.log(evenSortDouble([11, 2, 3, 14, 5, 6, 17, 8, 9]));


// 7-masala
// function reverseImage(arr) {
//   return arr.flat(Infinity).reverse()
// }

// console.log(reverseImage([[1,2,3],[4,5,6],[7,8,9]]));