/* =================================================================
   JSON & OOP: THE COMPLETE GUIDE
   =================================================================
   
   WHAT IS JSON?
   - It stands for "JavaScript Object Notation".
   - It is a TEXT FORMAT (String) used to store and transport data.
   - It looks like a JS Object, but it has stricter rules.
   - Crucial: JSON cannot store functions, methods, or 'undefined'.
*/

// --- 1. THE BASIC SYNTAX DIFFERENCE ---

// A. A normal JavaScript Object (Loose rules)
const jsObject = {
    id: 1,              // Keys don't need quotes
    name: 'Bond',       // Single quotes are fine
    greet: () => {}     // Functions are allowed
};

// B. A JSON String (Strict rules)
const jsonString = `{
    "id": 1,            
    "name": "Bond"      
}`; 
// Rules: 
// 1. Keys MUST be double-quoted ("key").
// 2. Strings MUST be double-quoted ("value").
// 3. NO trailing commas.
// 4. NO functions/methods.


/* =================================================================
   PART 2: CONVERTING (SERIALIZATION)
   Turning your Objects into Strings for storage or sending to a server.
   =================================================================
*/

const settings = {
    theme: "Dark",
    volume: 80,
    isAdmin: false
};

// JSON.stringify() -> Converts Object to JSON String
const dataToSend = JSON.stringify(settings);

console.log(typeof dataToSend); // "string"
console.log(dataToSend); 
// Output: '{"theme":"Dark","volume":80,"isAdmin":false}'


/* =================================================================
   PART 3: READING (DESERIALIZATION)
   Turning Strings back into Objects so you can use them.
   =================================================================
*/

const responseFromServer = '{"id": 55, "status": "active"}';

// JSON.parse() -> Converts JSON String to Object
const userData = JSON.parse(responseFromServer);

console.log(userData.id); // 55
console.log(typeof userData); // "object"


/* =================================================================
   PART 4: THE "OOP TRAP" (LOSING METHODS)
   This is the most common mistake beginners make with Classes & JSON.
   =================================================================
*/

class Player {
    constructor(name, score) {
        this.name = name;
        this.score = score;
    }

    // A method belonging to the class
    dance() {
        console.log(`${this.name} is dancing!`);
    }
}

const p1 = new Player("Mario", 100);
p1.dance(); // Works: "Mario is dancing!"

// -- SAVE TO JSON --
const savedGame = JSON.stringify(p1);
console.log(savedGame); 
// Output: '{"name":"Mario","score":100}' 
// NOTICE: The 'dance' method is GONE! JSON drops functions.

// -- LOAD FROM JSON --
const loadedGame = JSON.parse(savedGame);

console.log(loadedGame.name); // "Mario" (Data is safe)
// loadedGame.dance(); 
// ERROR: loadedGame.dance is not a function!
// Why? 'loadedGame' is a plain object, NOT an instance of 'Player'.


/* =================================================================
   PART 5: THE SOLUTION (RE-HYDRATION)
   How to turn JSON back into a real Class instance.
   =================================================================
*/

class BetterPlayer {
    constructor(name, score) {
        this.name = name;
        this.score = score;
    }

    dance() {
        console.log(`${this.name} is dancing!`);
    }

    // STATIC METHOD: A helper to recreate the object from JSON
    static fromJSON(jsonString) {
        const data = JSON.parse(jsonString); // Turn string to plain object
        // Create a NEW instance using that data
        return new BetterPlayer(data.name, data.score); 
    }
}

const original = new BetterPlayer("Luigi", 500);
const jsonStorage = JSON.stringify(original);

// RESTORE CORRECTLY
const restoredPlayer = BetterPlayer.fromJSON(jsonStorage);

console.log(restoredPlayer instanceof BetterPlayer); // true
restoredPlayer.dance(); // Works! "Luigi is dancing!"


/* =================================================================
   PART 6: ADVANCED TRICKS
   =================================================================
*/

// A. Formatting (Pretty Print)
// If you want JSON to be readable to humans (e.g., inside a file):
const pretty = JSON.stringify(original, null, 2); 
// The '2' means indent with 2 spaces.
/* Output:
{
  "name": "Luigi",
  "score": 500
}
*/

// B. Deep Copying Objects
// A quick way to clone an object (breaking references) is to 
// stringify it and immediately parse it back.
const copy = JSON.parse(JSON.stringify(original));
// 'copy' is a clone of 'original' but they are not linked in memory.


/* =================================================================
   SUMMARY
   =================================================================
   1. JSON is just a String format.
   2. keys must be "double quoted".
   3. It stores DATA, not BEHAVIOR (Methods are lost).
   4. Use JSON.stringify() to save.
   5. Use JSON.parse() to load.
   6. When loading into a Class, you must manually "Re-hydrate" (create new instance).
*/