let a = 5;
let b = 10;
console.log(a + b);
let greet = "Hello!";
console.log(`${greet} Welcome to the JavaScript world.`);


if (a < b) {
    console.log(`${a} is less than ${b}`);
}else {
    console.log(`${a} is not less than ${b}`);
}


for (let i = 0; i < 5; i++) 
{
    console.log(`Iteration number: ${i}`);
}


let array = [1, 2, 3, 4, 5];

for (let i = 0; i < array.length; i++) {
    console.log(`Array element at index ${i} is ${array[i]}`);
}

const person = {
    name: "John",
    age: 30,
    city: "New York"
}

console.log(`Name: ${person.name}, Age: ${person.age}, City: ${person.city}`);