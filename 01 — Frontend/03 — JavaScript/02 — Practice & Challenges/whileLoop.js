let outerLoop = 5;

while (outerLoop > 0) {
    outerLoop--;
    console.log("Outer Loop:", outerLoop);
    let innerLoop = 3;
    while (innerLoop > 0) {
        innerLoop--;
        console.log("  Inner Loop:", innerLoop);
    }
}