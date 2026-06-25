function amount(principle,time,rate){
    return (principle*rate*(1+rate)**time)/((1+rate)**time-1);


}
function amooutPerMonth(principle,rate,time){
    return ((principle*rate*(1+rate)**time)/((1+rate)**time-1)/12);
}
module.exports = {
    amount,
    amooutPerMonth
};