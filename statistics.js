function mean(arr){
    let sum = arr.reduce((total,num) => total+num, 0);
    return sum/arr.length;
    
}
function mode(arr){
    
}

module.exports = {
    mean
}