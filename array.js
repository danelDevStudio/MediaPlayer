let fruits = ["apple", "banana", "orange", "mango", "grapes"];
fruits.push("kiwi");
fruits.pop("apple");
fruits[3] = "strawberry";
console.log(fruits.length);

let numbers = [1, 2, 3, 4, 5, -3, -4, -2];
console.log(numbers[2]);

let mixed = [1, "hello", true, null, undefined];
console.log(mixed[2]);

const item = numbers
    .filter(num => num > 0)
    .map(n => ({ value: n }))
    .filter(obj => obj.value > 1)
    .map(obj => obj.value);

console.log(item);