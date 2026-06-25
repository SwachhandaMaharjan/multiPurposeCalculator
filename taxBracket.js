function singleMale(income) {
    if (income <=500000) {
        return 500000*0.01;
    }else if(income >500000 &&income <=700000){
        let store = 500000*0.01;
        return store+(income-500000)*0.1;
    }
    else if(income >700000 &&income <=1000000){
        let store = 500000*0.01;
        store += 200000*0.1;
        return store+(income-700000)*0.2;
    }
    else if(income >1000000 &&income <=2000000){
        let store = 500000*0.01;
        store += 200000*0.1;
        store += 300000*0.2;
        return store+(income-1000000)*0.3;
    }
    else if (income > 2000000 && income <=5000000){ 
        let store = 500000*0.01;
        store += 200000*0.1;
        store += 300000*0.2;
        store += 1000000*0.3;
        return store+(income-2000000)*0.36;
    }
    else if  (income>5000000) {
        let store = 500000*0.01;
        store += 200000*0.1;
        store += 300000*0.2;
        store += 1000000*0.3;
        store += 3000000*0.36;
        return store+(income-5000000)*0.39;
    }

}
//tax calculation for female citizen
function singleFemale(income) {
    if (income <=500000) 
        {
        return (500000*0.01)-10000;
    }
    else if(income >500000 &&income <=700000){
        let store = (500000*0.01)-10000;
        return store+(income-500000)*0.1;
    }
    else if(income >700000 &&income <=1000000){
        let store = (500000*0.01)-10000;
        store += 200000*0.1;
        return (store+(income-700000)*0.2)-10000;
    }
    else if(income >1000000 &&income <=2000000){
        let store = (500000*0.01)-10000;
        store += 200000*0.1;
        store += 300000*0.2;
        return (store+(income-1000000)*0.3)-10000;
    }
    else if (income > 2000000 && income <=5000000){ 
        let store = (500000*0.01)-10000;
        store += 200000*0.1;
        store += 300000*0.2;
        store += 1000000*0.3;
        return (store+(income-2000000)*0.36)-10000;
    }
    else if  (income>5000000) {
        let store = (500000*0.01)-10000;
        store += 200000*0.1;
        store += 300000*0.2;
        store += 1000000*0.3;
        store += 3000000*0.36;
        return (store+(income-5000000)*0.39)-10000;
    }
}

    //tax caluclation for married citizen
    function marriedCitizen(income) {
        if (income <=600000) {
            return 600000*0.01;
        }else if(income >600000 &&income <=800000){
            let store = 600000*0.01;
            return store+(income-600000)*0.1;
        }
        else if(income >800000 &&income <=1000000){
            let store = 600000*0.01;
            store += 200000*0.1;
            return store+(income-800000)*0.2;
        }
        else if(income >1000000 &&income <=2000000){
            let store = 600000*0.01;
            store += 200000*0.1;
            store += 200000*0.2;
            return store+(income-1000000)*0.3;
        }   
        else if (income > 2000000 && income <=5000000){
            let store = 600000*0.01;
            store += 200000*0.1;
            store += 200000*0.2;
            store += 1000000*0.3;
            return store+(income-2000000)*0.36;
        }
        else if  (income>5000000) {
            let store = 600000*0.01;
            store += 200000*0.1;
            store += 200000*0.2;
            store += 1000000*0.3;
            store += 3000000*0.36;
            return store+(income-5000000)*0.39;
        }
     }
module.exports = {
    singleMale,
    singleFemale,
    marriedCitizen
};