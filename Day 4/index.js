let count = 0;
function increment() {
    count++;
    document.getElementById("count").textContent = count;
    // console.log(document);
    // console.log(document.getElementById("count"));
}
function decrement() {
    count--;
    document.getElementById("count").textContent = count;
}
function reset() {
    count = 0;
    document.getElementById("count").textContent = count;
}
document.getElementById("in").onclick = increment;
document.getElementById("de").onclick = decrement;
document.getElementById("res").onclick = reset;


document.getElementById("in").addEventListener("mouseover", () => {
    console.log("Mouse is over Increment button!");
});
document.getElementById("de").addEventListener("mouseover", () => {
    console.log("Mouse is over Decrement button!");
});
document.getElementById("res").addEventListener("mouseover", () => {
    console.log("Mouse is over Reset button!");
});
document.getElementById("in").addEventListener("click",()=>
    {
console.log("Mouse is clicked to Increment button!");
});
document.getElementById("de").addEventListener("click",()=> 
    {
        console.log("Mouse is clicked to Decrement button!");
    });
document.getElementById("res").addEventListener("click",()=>
    { 
console.log("Mouse is clicked to Reset button!");
        });
