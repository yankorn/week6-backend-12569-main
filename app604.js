const greet = (name = 'Guest') => {
    return `Hello, ${name}`;
}

console.log(greet('John'));