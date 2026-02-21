let count=0;
let refElem=document.getElementById("ref");
function inc(){
    count++;
    refElem.innerText = count;
}
function dec(){
    count--;
    refElem.innerText = count;
}