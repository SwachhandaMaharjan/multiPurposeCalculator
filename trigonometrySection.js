function sine(perpendicular,hypothenous){
    if (hypothenous===0) return "Can't be done"
    return perpendicular/hypothenous;

}
function cosine(base,hypothenous){
    if (hypothenous===0) return "Can't be done"
    return base/hypothenous;
    
}
function tangent(perpendicular,base){
    if (base===0) return "Can't be done"
    return perpendicular/base;
    
}
function cosec(hypothenous,perpendicular){
    if (perpendicular===0) return "Can't be done"
    return hypothenous/perpendicular;
    
}
function secant(hypothenous,base){
    if (base === 0) return "cant be done"
    return hypothenous/base

}
function cotangent(base,perpendicular)
{
    if(perpendicular===0) return "cant be done"
    return base/perpendicular;
}
module.exports ={
    sine,
    cosine,
    tangent,
    cosec,
    secant,
    cotangent
};