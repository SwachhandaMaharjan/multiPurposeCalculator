const { amount } = require("./emiCalculator");

const nprToUsd = 0.0066
const usdToNpr = 150.63
function NPRTOUSD(amount){
    return amount*nprToUsd;


}
function USDTONPR(amount){
    return amount*usdToNpr;
}

//exporting module
module.exports = {
    NPRTOUSD,
    USDTONPR

}