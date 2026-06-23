//Object/array Destructuring
const student = {
    firstName: "John",
    age: 18,
    grade: 'A',
    info: {
        department: "IT",
        college:"Trattc",
    },
    fruit: [
        "Apple","Banan","Orange",
    ],
};

const { firstName, age, info: { department }, fruit: [first,second] } = student;
console.log(firstName);
console.log(age);
console.log(department);
console.log(first);