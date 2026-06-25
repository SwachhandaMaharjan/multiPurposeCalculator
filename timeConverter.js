function timeToMinute(timeInSeconds){
    return timeInSeconds/60;
}
function timeToHour(timeInSeconds){
    return timeInSeconds/3600;
}

module.exports = {
    timeToMinute,
    timeToHour
}