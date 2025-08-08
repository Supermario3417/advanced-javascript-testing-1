// ---------------------------------
console.log('- -');
console.log('Closure Basics');
console.log('- -');
// ---------------------------------

let CB_x = 1;

const parentFunction = () => {
    let myValue = 2;
    console.log(CB_x);
    console.log(myValue);

    const childFunction = () => {
        console.log(CB_x += 5);
        console.log(myValue += 1);
    }

    return childFunction;
}

const result = parentFunction();
console.log(result);

result();
result();
result();
console.log(CB_x);
//console.log(myValue); //This line won't work! Why? YOU ARE TRYING TO REFRENCE A LOCAL VARIABLE!!

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Closure with an IIFE');
console.log('- -');
// ---------------------------------

const privateCounter = (() => {
    let count = 0;
    console.log('initial value: ' + count);
    return () => { count += 1; console.log(count) }
})

privateCounter();
privateCounter();
privateCounter();

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Closure with an IIFE and a Parameter');
console.log('- -');
// ---------------------------------


const credits = ((num) => {
    let credits = num;
    console.log('initial credits value: ' + credits);
    return () => {
        credits -= 1;
        if (credits > 0) console.log('Playing game, ' + credits + ' credit(s) remaining');
        if (credits < 0) console.log('Not enough credits');
    }
})(3);

credits();
credits();
credits();
credits();

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Hello __proto__');
console.log('- -');
// ---------------------------------

const person = {
    alive: true
}

const musician = {
    plays: true
}

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('New Modewern Methods vs __proto__');
console.log('- -');
// ---------------------------------

musician.__proto__ = person;
console.log(musician.plays);
console.log(musician.alive);
console.log(musician);

Object.setPrototypeOf(musician, person);
console.log(Object.getPrototypeOf(musician));
console.log(musician.__proto__);
console.log(Object.getPrototypeOf(musician) === musician.__proto__);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('More than one link in the prototype chain');
console.log('- -');
// ---------------------------------

console.log(musician.plays);
console.log(musician.alive);

const guitarist = {
    strings: 6,
    __proto__: musician
}

console.log(guitarist.alive);
console.log(guitarist.plays);
console.log(guitarist.strings);
console.log(guitarist);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Inheriting a Getter and a Setter, Inheriting from the JavaScript Object, & Looping through direct and inherited keys');
console.log('- -');
// ---------------------------------

const car = {
    doors: 2,
    seats: "vinyl",
    get seatMaterial() {
        return this.seats;
    },
    set seatMaterial(material) {
        this.seats = material;
    }
}

const luxuryCar = {};
Object.setPrototypeOf(luxuryCar, car);
luxuryCar.seatMaterial = "leather";
console.log(luxuryCar);
console.log(luxuryCar.doors);
console.log(car);

console.log(luxuryCar.valueOf());

console.log(Object.keys(luxuryCar));
Object.keys(luxuryCar).forEach(key => {
    console.log(key);
})

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Object Constructor Functions and Prototypes');
console.log('- -');
// ---------------------------------

function Animal(species) {
    this.species = species;
    this.eats = true;
}

Animal.prototype.walks = function () {
    return 'A ' + this.species + ' is walking.';
};

const Bear = new Animal("bear");

console.log(Bear.species);
console.log(Bear.walks());

console.log(Bear.__proto__);
console.log(Bear.__proto__ === Animal.prototype);
console.log(Animal.prototype);
console.log(Bear);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('JavaScript ES6 Classes and Extending Classes');
console.log('- -');
// ---------------------------------

class Vehicle {
    constructor() {
        this.wheels = 4,
        this.motorized = true
    }

    ready() {
        return "Ready to go!";
    }
}

class Motorcycle extends Vehicle {
    constructor() {
        super();
        this.wheels = 2;
    }

    wheelie() {
        return "On one wheel now!"
    }
}
const myBike = new Motorcycle();
console.log(myBike);
console.log(myBike.wheels);
console.log(myBike.ready());
console.log(myBike.wheelie());

const myTruck = new Vehicle();
console.log(myTruck);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Iteration vs Recursion');
console.log('- -');
// ---------------------------------

const countToTen = (num = 1) => {
    while (num <= 10) {
        console.log(num);
        num++;
    }
}

countToTen();

const recurToTen = (num = 1) => {
    if (num > 10) return;
    console.log(num);
    num++;
    recurToTen(num);
}

recurToTen();

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('The Fibonacci Sequence');
console.log('- -');
// ---------------------------------

const fibonacci = (num, array = [0, 1]) => {
    while (num > 2) {
        const [nextToLast, last] = array.slice(-2);
        array.push(nextToLast + last);
        num -= 1;
    }
    return array;
}

console.log(fibonacci(12));

const fib = (num, array = [0, 1]) => {
    if (num <= 2) return array;
    const [nextToLast, last] = array.slice(-2);
    return fib(num - 1, [...array, nextToLast + last]);
}

console.log(fib(12));

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Find the nth Fibonacci Number');
console.log('- -');
// ---------------------------------

const fibonacciPos = (pos) => {
    if (pos <= 1) return pos;
    const seq = [0, 1];
    for (let i = 2; i <= pos; i++) {
        const [nextToLast, last] = seq.slice(-2);
        seq.push(nextToLast + last);
    }
    return seq[pos];
}

console.log(fibonacciPos(8));

const fibPos = (pos) => {
    if (pos < 2) return pos;
    return fibPos(pos - 1) + fibPos(pos - 2);
}

const fibPos2 = pos => pos < 2 ? pos : fibPos(pos - 1) + fibPos (pos - 2);

console.log(fibPos(8));
console.log(fibPos2(8));

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Real World Recursion: Example 1');
console.log('- -');
// ---------------------------------

const getAWSProductIdImages = async () => {
    if (data.IsTruncated) {
        return await getAWSProductIdImages(
            productId,
            s3,
            resultArray,
            data.NextContinuationToken
        );
    }
    return resultArray;
}

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Real World Recursion: Example 2');
console.log('- -');
// ---------------------------------

const artistsByGenre = {
    jazz: ["Miles Davis", "John Coltrane"],
    rock: {
        classic: ["Bob Seger"],
        hair: ["Def Leppard", "Whitesnake", "Posion"],
        alt: {
            classic: ["Pearl Jam", "The Killers"],
            current: ["Joywave", "Sir Sly"]
        }
    },
    unclassified: {
        new: ["Caamp", "Neil Young"],
        classic: ["Seal", "Morcheeba", "Chris Stapleton"]
    }
}

const getArtistNames = (dataObj, arr = []) => {
    Object.keys(dataObj).forEach(key => {
        if (Array.isArray(dataObj[key])) {
            return dataObj[key].forEach(artist => {
                arr.push(artist);
            });
        }
        getArtistNames(dataObj[key], arr);
    });
    return arr;
}

console.log(getArtistNames(artistsByGenre));

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('A basic example of currying');
console.log('- -');
// ---------------------------------

const buildSandwich = (ingredient1) => {
    return (ingredient2) => {
        return (ingredient3) => {
            return ingredient1 + ", " + ingredient2 + ", " + ingredient3;
        }
    }
}

const mySandwich = buildSandwich("Bacon")("Lettuce")("Tomato");
console.log(mySandwich);

const buildSammy = ingred1 => ingred2 => ingred3 =>
    ingred1 + ", " + ingred2 + ", " + ingred3;

const mySammy = buildSammy("Turkey")("Chesse")("Bread");
console.log(mySammy);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Partially applying curried functions');
console.log('- -');
// ---------------------------------

const multiply = (PACF_x, PACF_y) => PACF_x * PACF_y;

const curriedMultiply = PACF_x => PACF_y => PACF_x * PACF_y;

console.log(multiply(2, 3));
console.log(curriedMultiply(2));
console.log(curriedMultiply(2)(3));

const timesTen = curriedMultiply(10);
console.log(timesTen);
console.log(timesTen(8));

// const updateElemText = id => content => document.querySelector('#' + id).textContent = content;
// const updateHeaderText = updateElemText('header');
// updateHeaderText("Sup 3417!");

const addCustomer = fn => (...args) => {
    console.log('saving customer info...');
    return fn(...args);
}

const processOrder = fn => (...args) => {
    console.log('processing order #' + args + '...');
    return fn(...args);
}

const completeOrder = (...args) => {
    console.log('Order #' + args[0] + ' ready');
}

completedOrder = (processOrder(completeOrder));
console.log(completedOrder);
completedOrder = (addCustomer(completeOrder));
completedOrder("1000");

const curry  = (fn) => {
    console.log(fn.length + " (1)");
    return curried = (...args) => {
        console.log(fn.length + " (2)");
        console.log(args.length + " (3)");
        console.log(...args + " (4)");
        if (fn.length !== args.length) {
            return curried.bind(null, ...args);
        }
        return fn(...args);
    }
}

const total = (x, y, z) => x + y + z;

const curriedTotal = curry(total);
console.log(curriedTotal(10)(20)(30));

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Passing values vs. Passing refrences');
console.log('- -');
// ---------------------------------

let PVorPR_x = 2;
let PVorPR_y = PVorPR_x;
PVorPR_y += 1;
console.log(PVorPR_y);
console.log(PVorPR_x);

let PVorPR_xArray = [1, 2, 3];
let PVorPR_yArray = PVorPR_xArray;
PVorPR_yArray.push(4);
console.log(PVorPR_yArray);
console.log(PVorPR_xArray);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Mutable vs. Immutable data');
console.log('- -');
// ---------------------------------

let myName = "3417";
myName[3] = 8; //IT WON'T WORK, BUB!
console.log(myName);

myName = "3418";
console.log(myName);

PVorPR_yArray[0] = 9;
console.log(PVorPR_yArray);
console.log(PVorPR_xArray);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('An impure function');
console.log('- -');
// ---------------------------------

const addToScoreHistory = (array, score) => {
    array.push(score);
    return array;
}

const scoreArray = [44, 23, 12];
console.log(addToScoreHistory(scoreArray, 14));

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('How to make a shallow copy');
console.log('- -');
// ---------------------------------

const MASC_zArray = [...PVorPR_yArray, 10];
console.log(MASC_zArray);
console.log(PVorPR_yArray);

console.log(PVorPR_xArray === PVorPR_yArray);
console.log(PVorPR_yArray === MASC_zArray);

const MASC_tArray = Object.assign([], MASC_zArray);
console.log(MASC_tArray);
console.log(MASC_zArray === MASC_tArray);
MASC_tArray.push(11);
console.log(MASC_zArray);
console.log(MASC_tArray);

PVorPR_yArray.push([8, 9, 10]);
const MASC_vArray = [...PVorPR_yArray];
console.log(MASC_vArray);
MASC_vArray[4].push(5);
console.log(MASC_vArray);
console.log(PVorPR_yArray);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('How to shallow freeze an object');
console.log('- -');
// ---------------------------------

const scoreObj = {
    "first": 44,
    "second": 12,
    "third": {"a": 1, "b": 2}
}

Object.freeze(scoreObj);
scoreObj.third.a = 8;
console.log(scoreObj);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('How to make a deep copy');
console.log('- -');
// ---------------------------------

const newScoreObj = JSON.parse(JSON.stringify(scoreObj));
console.log(newScoreObj);
console.log(newScoreObj === scoreObj);

const deepClone = obj => {

    if (typeof obj !== "object" || obj === null) return obj;

    const newObject = Array.isArray(obj) ? [] : {};

    for (let key in obj) {
        const value = obj[key];
        newObject[key] = deepClone(value);
    }

    return newObject;
}

const newScoreArray = deepClone(scoreArray);
console.log(newScoreArray);
console.log(newScoreArray === scoreArray);

const myScoreObj = deepClone(scoreObj);
console.log(myScoreObj);
console.log(myScoreObj == scoreObj);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('A pure function');
console.log('- -');
// ---------------------------------

const pureAddToScoreHistory = (array, score, cloneFunc) => {
    const newArray = cloneFunc(array);
    newArray.push(score);
    return newArray;
}

const pureScoreHistory = pureAddToScoreHistory(scoreArray, 18, deepClone);

console.log(pureScoreHistory);
console.log(scoreArray);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Pure functions rule #1 example');
console.log('- -');
// ---------------------------------

const add = (x, y) => x + y;
console.log(add(2, 3));

const fullName = (first, last) => first + " " + last;
console.log(fullName("3417", "3418"));


// const firstName = () => "3417";

// const firstName = "3417";

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Pure functions rule #2 example');
console.log('- -');
// ---------------------------------

const z = 5;
const sum = (x, y) => x + y + z;
console.log(sum(2, 2));

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Impure function examples');
console.log('- -');
// ---------------------------------

let IFE_x = 1;
const increment = () => IFE_x += 1;
console.log(increment());
console.log(IFE_x);

const myArray = [1, 2, 3];
const addToArray = (array, data) => {
    array.push(data);
    return array;
}
console.log(addToArray(myArray, 4));
console.log(myArray);

const pureIncrement = (num) => num += 1;
console.log(pureIncrement(IFE_x));
console.log(IFE_x);

const pureAddToArray = (array, data) => [...array, data];
console.log(pureAddToArray(myArray, 5));
console.log(myArray);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Impure function examples');
console.log('- -');
// ---------------------------------

const oneToFive = [1, 2, 3, 4, 5];
const oddToFive = oneToFive.filter(elem => elem % 2 !== 0);
console.log(oddToFive);

const doubled = oneToFive.map(elem => elem * 2);
console.log(doubled);

const summed = oneToFive.reduce((acc, elem) => acc + elem);
console.log(summed);

console.log(oneToFive);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('IIFE (Immediatly Invoked Function Expression)');
console.log('- -');
// ---------------------------------

(() => {
    //Stuff?
});

(function () {
    //Stuff?
});

(function myIIFE() {
    num++;
    console.log(num);
    return num !== 5 ? myIIFE(num) : console.log('Finished!');
})(num = 0);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('IIFE Reason 1: Avoid Polluting the Global Object Namespace');
console.log('- -');
// ---------------------------------

const IFFE_R1_x = "What is this!?!?";

const helloWorld =() => "Hello World!";

(() => {
    const x = "IIFE is what?";
    const helloWorld = () => "Hello IIFE";
    console.log(x);
    console.log(helloWorld());
})();

console.log(IFFE_R1_x);
console.log(helloWorld());

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('IIFE Reason 2: Create Private Variables & Methods with Closures');
console.log('- -');
// ---------------------------------

const IIFE_increment = (() => {
    let counter = 0;
    console.log(counter);
    const credits = (num) => console.log('I have ' + num + ' credit(s).');
    return () => {counter++; credits(counter);}
})();

IIFE_increment();
IIFE_increment();
// credits(3); //This would be an error if this wasn't defined globally

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('IIFE Reason 3: The Module Pattern, The Revealing Patter, and Injecting a Namespace');
console.log('- -');
// ---------------------------------

const Score = (() => {
    let count = 0;

    return {
        current: () => {return count},
        increment: () => {count++},
        reset: () => {count = 0}
    }
})();

Score.increment();
console.log(Score.current());
Score.increment();
console.log(Score.current());
Score.increment();
console.log(Score.current());

const Game = (() => {
    let count = 0;
    const current = () => {return 'Game score is ' + count + '.'}
    const incerment = () => {count++};
    const reset = () => {count = 0};

    return {
        current: current,
        increment: increment,
        reset: reset
    }
})();

Game.increment();
console.log(Game.current());

((namespace) => {
    namespace.count = 0;
    namespace.current = function () {return 'App count is ' + this.count + '.'};
    namespace.increment = function () {this.count++};
    namespace.reset = function () {this.count = 0};
})(window.App = window.App || {});

App.increment();
console.log(App.current());

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Problems with object inheritance');
console.log('- -');
// ---------------------------------

class Pizza {
    constructor(size, crust, sauce) {
        this.size = size;
        this.crust = crust;
        this.sauce = sauce;
        this.toppings = [];
    }
    prepare() {console.log('Preparing')}
    bake() {console.log('Baking...')}
    ready() {console.log('Ready!')}
}

//Problem: Repeating methoods
class Salad {
    constructor(size, dressing) {
        this.size = size;
        this.dressing = dressing;
    }
    prepare() {console.log('Preparing')}
    toss() {console.log('Tossing...')}
    ready() {console.log('Ready!')}
}

class stuffedCrustPizza {
    stuff() {console.log('Stuffing crust..')}
}

class butteredCrustPizza {
    butter() {console.log('Buttering crust..')}
}

class stuffedButteredCrustPizza {
    stuff() {console.log('Stuffing crust..')}
    butter() {console.log('Buttering crust..')}
}

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Composition to the rescue');
console.log('- -');
// ---------------------------------

const prepare = () => {
    return {
        prepare: () => console.log('Prepare...')
    }
}

const bake = () => {
    return {
        bake: () => console.log('Baking...')
    }
}

const toss = () => {
    return {
        toss: () => console.log('Tossing...')
    }
}

const ready = () => {
    return {
        ready: () => console.log('Ready...')
    }
}

const stuff = () => {
    return {
        stuff: () => console.log('Stuffing...')
    }
}

const butter = () => {
    return {
        butter: () => console.log('Buttering...')
    }
}

const createPizza = (size, crust, sauce) => {
    const pizza = {
        size: size,
        crust: crust,
        sauce: sauce,
        toppings: []
    }
    
    return {
        ...pizza,
        ...prepare(),
        ...bake(),
        ...ready()
    }
}

const createSalad = (size, dressing) => {
    return {
        size: size,
        dressing: dressing,
        ...prepare(),
        ...toss(),
        ...ready()
    }
}

const createStuffedButteredCrustPizza = (pizza) => {
    return {
        ...pizza,
        ...stuff(),
        ...butter()
    }
}

const anotherPizza = createPizza("medium", "normal", "original");
const sombodysPizza =createStuffedButteredCrustPizza(anotherPizza);

const threeFourOneSevensPizza = createStuffedButteredCrustPizza(createPizza("medium", "normal", "original"));

threeFourOneSevensSalad = createSalad("side", "none");

threeFourOneSevensPizza.bake();
threeFourOneSevensPizza.stuff();
threeFourOneSevensSalad.prepare();
console.log(threeFourOneSevensPizza);
console.log(threeFourOneSevensSalad);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Data structure mutation');
console.log('- -');
// ---------------------------------

const addTopping = (pizza, topping) => {
    pizza.toppings.push(topping);
    return pizza;
}

const threeFourOneEightsPizza = createPizza("small", "this", "original");
console.log(threeFourOneEightsPizza);
console.log(addTopping(threeFourOneEightsPizza, "pepperoni"));
console.log(threeFourOneEightsPizza); //MUTATED!!!! (AAAAAHHHHH)

// const shallowPizzaClone = (fn) => {
//     return (obj, array) => {
//         const newObj = {...obj};
//         return fn(newObj, array);
//     }
// }

const shallowPizzaClone = (fn) => (obj, array) => fn({...obj}, array);

let addToppings = (pizza, toppings) => {
    pizza.toppings + [...pizza.toppings, ...toppings];
    return pizza;
}

addToppings = shallowPizzaClone(addToppings);

const timsPizza = createPizza("medium", "thin", "original");
const timsPizzaWithToppings = addToppings(timsPizza, ["olives", "cheese", "pepperoni"]);
console.log(timsPizzaWithToppings);
console.log(timsPizza);
console.log(timsPizzaWithToppings === timsPizza);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Data structure mutation');
console.log('- -');
// ---------------------------------

const add2 = (x) => x + 2;
const subtract1 = (x) => x - 1;
const multiplyBy5 = (x) => x * 5;

const CAP_result = multiplyBy5(subtract1(add2(4)));
console.log(CAP_result);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Creating a compose function');
console.log('- -');
// ---------------------------------

const compose = (...fns) => val => fns.reduceRight((prev, fn) => fn(prev), val);

const compResult = compose(multiplyBy5, subtract1, add2)(4);
console.log(compResult);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Creating a pipe function');
console.log('- -');
// ---------------------------------


const pipe = (...fns) => (val) => fns.reduce((prev, fn) => fn(prev), val);

const pipeResult = pipe(add2, subtract1, multiplyBy5)(5);
console.log(pipeResult);

const pipeResult2 = pipe(
    add2,
    subtract1,
    multiplyBy5
)(6);
console.log(pipeResult2);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Adding a function with multiple parameters');
console.log('- -');
// ---------------------------------

const divideBy = (divisor, num) => num /divisor;

const pipeResult3 = pipe(
    add2,
    subtract1,
    multiplyBy5,
    x => divideBy(2, x)
)(5);
console.log(pipeResult3);

const divBy = (divisor) => (num) => num / divisor;
const divideBy2 = divBy(2);

const pipeResult4 = pipe(
    add2,
    subtract1,
    multiplyBy5,
    divideBy2
)(5);
console.log(pipeResult4);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Example: A word count function');
console.log('- -');
// ---------------------------------

const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."

const splitOnSpace = (string) => string.split(' ');
const count = (array) => array.length;

const wordCount = pipe(
    splitOnSpace,
    count
);

console.log(wordCount(lorem));

const egbdf = "Every good boy does fine.";
console.log(wordCount(egbdf));

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Nested pipe function example: palindrome checks');
console.log('- -');
// ---------------------------------


const pal1 = "3417";
const pal2 = "Lemons";
const pal3 = "RUN";

const split = (string) => string.split('');
const join = (string) => string.join('');
const lower = (string) => string.toLowerCase();
const reverse = (array) => array.reverse();

const fwd = pipe(
    splitOnSpace,
    join,
    lower
);

const rev = pipe(
    fwd,
    split,
    reverse,
    join
);

console.log(fwd(pal1) === rev(pal1));
console.log(fwd(pal2) === rev(pal2));
console.log(fwd(pal3) === rev(pal3));

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Example 1 of Adding close / copy functions to compose / pipe');
console.log('- -');
// ---------------------------------

const CLONEPIPE_scoreObj = {home: 0, away: 0};

const shallowClone = (obj) => Array.isArray(obj) ? [...obj] : {...obj};

const incrementHome = (obj) => {
    obj.home += 1;
    return obj;
}

const homeScore = pipe(
    shallowClone,
    incrementHome
);

console.log(homeScore(CLONEPIPE_scoreObj));
console.log(CLONEPIPE_scoreObj);
console.log(homeScore(CLONEPIPE_scoreObj) === CLONEPIPE_scoreObj);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Example 2 of Adding close / copy functions to compose / pipe');
console.log('- -');
// ---------------------------------

let incrementHomeB = (cloneFn) => (obj) => {
    const newObj = cloneFn(obj);
    newObj.home += 1;
    return newObj;
}

incrementHomeB = incrementHomeB(shallowClone);

const homeScoreB = pipe(
    incrementHomeB
);

console.log(homeScoreB(scoreObj));
console.log(scoreObj);

// ---------------------------------
console.log('------------------');
console.log('- -');
console.log('Example 3 of Adding close / copy functions to compose / pipe');
console.log('- -');
// ---------------------------------

console.log(homeScoreB(CLONEPIPE_scoreObj));
console.log(CLONEPIPE_scoreObj);

let incrementHomeC = (cloneFn) => (obj) => {
    const newObj = cloneFn(obj);
    newObj.home += 1;
    return newObj;
}

const homeScoreC = pipe(
    x => incrementHomeC(x, shallowClone)
);

console.log(homeScoreC(scoreObj));
console.log(scoreObj);