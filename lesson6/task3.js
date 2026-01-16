let checkOrder = function (available, ordered){
    if (ordered > available) {
        return "Your order is too large, we don’t have enough goods";
    } else if (ordered == 0) { 
        return "Your order is empty"
    } else if (available >= ordered) {
        return "Your order is accepted"
    }
    }
    console.log (checkOrder (20,35)); 
    console.log (checkOrder (20, 0));
    console.log (checkOrder (200,35));  
