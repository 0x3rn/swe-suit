/* =================================================================
   OBJECT-ORIENTED JAVASCRIPT (OOJS): THE COMPLETE GUIDE
   =================================================================
   
   CORE CONCEPTS:
   1. Classes (The Blueprints)
   2. Instances (The Actual Objects)
   3. Inheritance (Parents and Children)
   4. Encapsulation (Privacy/Security)
   5. Polymorphism (Overriding behaviors)
*/


// --- 1. THE OLD WAY vs. THE NEW WAY ---

// A. Object Literal (Good for single items)
// If you only need one player, this is fine.
const player1 = {
    name: "Mario",
    score: 0,
    jump: function() { console.log("Boing!"); }
};

// BUT, if you need 100 players, copy-pasting this 100 times is a nightmare.
// That is why we use CLASSES.


// --- 2. DEFINING A CLASS (THE BLUEPRINT) ---

// We use the 'class' keyword. By convention, class names start with a Capital Letter.
class Player {
    
    // The CONSTRUCTOR is a special method.
    // It runs AUTOMATICALLY every time you create a new instance (new object).
    // Think of it as the "setup" function.
    constructor(name, startingLevel) {
        // 'this' refers to the specific object being created right now.
        this.name = name;           // Property: The name
        this.level = startingLevel; // Property: The level
        this.score = 0;             // Property: Default score
    }

    // METHODS (Functions that belong to the class)
    // You don't need the word 'function' inside a class.
    gainXp(amount) {
        this.score += amount;
        console.log(`${this.name} gained ${amount} XP! Total: ${this.score}`);
    }

    describe() {
        return `${this.name} is level ${this.level} with ${this.score} points.`;
    }
}


// --- 3. CREATING INSTANCES (THE OBJECTS) ---

// We use the 'new' keyword to turn the Blueprint into a real Object.
const hero = new Player("Link", 1);
const villain = new Player("Bowser", 50);

// These are now independent objects.
hero.gainXp(100);   // "Link gained 100 XP!"
villain.gainXp(50); // "Bowser gained 50 XP!"

console.log(hero.describe()); 
// Output: "Link is level 1 with 100 points."


// --- 4. INHERITANCE (EXTENDING CLASSES) ---

// Sometimes you want a specific type of Player that has everything a normal Player has,
// plus some extra special abilities. We use 'extends'.

// 'Mage' is a CHILD class. 'Player' is the PARENT class.
class Mage extends Player {
    
    constructor(name, level, manaPoints) {
        // super() calls the Parent's constructor.
        // You MUST call super() before using 'this' in a child class.
        super(name, level); 
        
        // Now we add the specific Mage stuff.
        this.mana = manaPoints;
    }

    // A method specific to Mages
    castSpell() {
        if (this.mana > 0) {
            console.log(`${this.name} casts a Fireball!`);
            this.mana -= 10;
        } else {
            console.log("Not enough mana!");
        }
    }
}

const gandalf = new Mage("Gandalf", 99, 50);
gandalf.gainXp(500); // He has normal Player methods!
gandalf.castSpell(); // He also has Mage methods!
// hero.castSpell(); // ERROR! The normal 'hero' is not a Mage.


// --- 5. POLYMORPHISM (OVERRIDING METHODS) ---

// Polymorphism means "many forms". 
// A child class can overwrite a method from the parent to behave differently.

class Warrior extends Player {
    // We are overwriting the 'describe' method from Player
    describe() {
        return `${this.name} IS A MIGHTY WARRIOR! RAWR!`;
    }
}

const conan = new Warrior("Conan", 10);
console.log(conan.describe()); // Uses the WARRIOR version, not the Player version.


// --- 6. ENCAPSULATION (PRIVATE FIELDS) ---

// Sometimes you want to protect data so code outside the class can't mess it up.
// In modern JS, we use '#' to make a field PRIVATE.

class BankAccount {
    #balance; // This creates a private field.

    constructor(initialMoney) {
        this.#balance = initialMoney;
    }

    deposit(amount) {
        this.#balance += amount;
        console.log(`Deposited ${amount}.`);
    }

    getBalance() {
        return this.#balance; // We can read it inside the class...
    }
}

const myAccount = new BankAccount(100);
myAccount.deposit(50);
console.log(myAccount.getBalance()); // 150

// console.log(myAccount.#balance); 
// ERROR: Private field '#balance' must be declared in an enclosing class
// This protects the bank balance from being hacked directly!


// --- 7. GETTERS AND SETTERS ---

// These look like properties, but they act like functions.
// They are great for validating data before changing it.

class User {
    constructor(name) {
        this._name = name; // Convention: underscore means "internal use"
    }

    // GETTER: Allows us to read the property
    get name() {
        return this._name.toUpperCase(); // We can modify how it looks when accessed
    }

    // SETTER: Allows us to write the property (with rules!)
    set name(newName) {
        if (newName.length < 3) {
            console.log("Name is too short!");
            return;
        }
        this._name = newName;
    }
}

const user = new User("tim");
console.log(user.name); // "TIM" (The getter made it uppercase)
user.name = "Al";       // "Name is too short!" (The setter blocked it)


// --- 8. STATIC METHODS ---

// Static methods belong to the CLASS ITSELF, not the object.
// You call them on the class name. usually utility functions.

class MathHelper {
    static add(a, b) {
        return a + b;
    }
}

console.log(MathHelper.add(5, 5)); // 10
// const m = new MathHelper();
// m.add(5,5); // ERROR: add is not a function of the instance 'm'


// --- 9. THE "UNDER THE HOOD" (PROTOTYPES) ---
// Just so you know: Classes in JS are actually "Syntactic Sugar" over Prototypes.
// Before 2015, we wrote OOP like this:

function OldCar(brand) {
    this.brand = brand;
}
OldCar.prototype.drive = function() {
    console.log("Vroom");
};

// This is functionally identical to using 'class', but 'class' is cleaner.

/* =================================================================
   SUMMARY
   =================================================================
   1. Class: The Blueprint.
   2. Object: The result of 'new Class()'.
   3. Extends: How you share features (Inheritance).
   4. #: Keeps data safe (Encapsulation).
   5. Static: Tools that don't need an object instance.
*/