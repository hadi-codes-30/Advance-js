const animal = {
  eats: true,
  walk() {
    console.log('Animal walks');
  }
};
const rabbit = Object.create(animal); 
rabbit.jumps = true;
console.log(rabbit.jumps); 
console.log(rabbit.eats);  
rabbit.walk();              
console.log(rabbit.__proto__ === animal); 
console.log(Object.getPrototypeOf(rabbit) === animal); 





class An {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} makes a sound`);
  }
}
class Dog extends An {
  speak() {
    console.log(`${this.name} barks`);
  }
}
const d = new Dog('Rex');
d.speak(); 