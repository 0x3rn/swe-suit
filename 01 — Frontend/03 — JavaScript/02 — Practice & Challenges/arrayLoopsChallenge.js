// create a new js file for this challenge
// create an array of cities of any size
// use a forEach structure to go through the array
// number each city beginning with 1

let cities = ['lagos', 'seoul', 'sydney', 'tokyo', 'new york', 'london', 'abuja', 'enugu', 'san francisco', 'washington']
cities.forEach(function(city, index){
    let count = index + 1
    console.log(count + '. ' + city)
});