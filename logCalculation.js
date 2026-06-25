function commonLog(value){
    return Math.log10(value);
}
function naturalLog(value){
    return Math.log(value)

}
function customLog(value,base){
    if (value<=0){
        throw new Error("Values must be greater than 0");// therow new is use to catch and throw the error when the error is met the program stops working and display the message
    }
    if (base<=0||base===1){
        throw new Error("The base must be greater than 0 but not equals to one")

    }
    return Math.log(value)/Math.log(base)
}
module.exports = {
    commonLog,
    naturalLog,
    customLog
}