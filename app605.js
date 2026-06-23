//Closures function
const createCouter = () => {
    let count = 0;
    return {
        increment: () => count++,
        decrement: () => count--,
        getCounter: () => count
    };
}

const myCounter = createCouter();
console.log(myCounter.increment());//1
console.log(myCounter.decrement());//0
console.log(myCounter.getCounter());//0