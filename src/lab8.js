// ======== Задание 1 ========
function getPropertyValues(items, key) {
    return items.map(item => item[key]).filter(value => value !== undefined);
}

const groupList = [
   { name: 'Юрий', age: 21 },
   { name: 'Алексей', age: 20 },
   { name: 'Мария', age: 20 },
   { name: 'Дмитрий', age: 22 },
   { name: 'Анна', age: 20 },
   { age: 35 },
];

const namesResult = getPropertyValues(groupList, 'name');
console.log('Задание 1:', namesResult); // [ 'Юрий', 'Алексей', 'Мария', 'Дмитрий', 'Анна' ]


// ======== Задание 2 ========
function makeCounter() {
    let current = 0;
    return function () {
        current += 1;
        console.log('Счетчик:', current);
    };
}

const firstCounter = makeCounter();
firstCounter(); // 1
firstCounter(); // 2

const secondCounter = makeCounter();
secondCounter(); // 1
secondCounter(); // 2


// ======== Задание 3 ========
function reverseLongWords(text) {
    return text.split(' ').map(word => {
        if (word.length >= 5) {
            return word.split('').reverse().join('');
        }
        return word;
    }).join(' ');
}

console.log('Задание 3 (пример 1):', reverseLongWords("Привет от Legacy")); // тевирП от ycageL
console.log('Задание 3 (пример 2):', reverseLongWords("This is a test"));   // This is a test


// ======== Задание 4 ========
function findTwoSum(numbers, targetSum) {
    const seen = new Map();
    
    for (let i = 0; i < numbers.length; i++) {
        const needed = targetSum - numbers[i];
        
        if (seen.has(needed)) {
            return [seen.get(needed), i];
        }
        
        if (!seen.has(numbers[i])) {
            seen.set(numbers[i], i);
        }
    }
    return [];
}

console.log('Задание 4:', findTwoSum([2, 7, 11, 15], 9)); // [0, 1]


// ======== Задание 5 ========
function findCommonSuffix(words) {
    if (words.length === 0) return "";
    let suffix = words[0];
    
    for (let i = 1; i < words.length; i++) {
        while (!words[i].endsWith(suffix)) {
            suffix = suffix.substring(1);
            if (suffix === "") return "";
        }
    }
    return suffix.length >= 2 ? suffix : "";
}

console.log('Задание 5 (пример 1):', findCommonSuffix(["цветок", "поток", "хлопок"])); // "ок"
console.log('Задание 5 (пример 2):', findCommonSuffix(["собака", "гоночная машина", "машина"])); // ""
