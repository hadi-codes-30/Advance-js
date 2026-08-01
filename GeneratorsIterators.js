function* countUpTo(max) {
  let count = 1;
  while (count <= max) {
    yield count;
    count++;
  }
}

const gen = countUpTo(3);
console.log(gen.next()); 
console.log(gen.next()); 
console.log(gen.next()); 
console.log(gen.next()); 
for (const num of countUpTo(3)) {
  console.log(num); 
}




function* infiniteIds() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

const idGen = infiniteIds();
console.log(idGen.next().value); 
console.log(idGen.next().value); 
console.log(idGen.next().value); 




const range = {
  start: 1,
  end: 5,
  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;
    return {
      next() {
        return current <= end
          ? { value: current++, done: false }
          : { value: undefined, done: true };
      }
    };
  }
};

for (const n of range) {
  console.log(n); 
}