function add(numOne,numTwo){
    return numOne+numTwo;
}
function diff(numOne,numTwo){
    return numOne-numTwo;
}
function product(numOne,numTwo){
    return numOne*numTwo;
}
function division(numOne,numTwo){
    if (numTwo===0) return "The Operation is possible"
        return numOne/numTwo;
}

module.exports = {
    add,
    diff,
    product,
    division
};