
//Declare Product Variables
   
    let productName = "Refrigerator";
    let basePrice = 15900;
    let discountPercent = 30;
    let taxRate = 18;
    let stockStatus = "in_stock";

//Product Deatils

   function productDetails() {
    console.log("Product Name:", productName);
    console.log("Base Price:", basePrice);
    console.log("Discount:", discountPercent + "%");
    console.log("Tax Rate:", taxRate );
    console.log("Stock Status:", stockStatus);
}


//Calculate discounted price

function calculateDiscountedPrice(price, discount){
    let discountamount = (price * discount/100);
    let discountedprice = price - discountamount;

   return discountedprice;
}


//Calculated tax
function calculateTax(price, taxRate){
    let taxpercentage = (price * taxRate / 100);
    return taxpercentage;

}
 


 //Calculated final price

function calculateFinalPrice(price, discount, taxRate) {

    let discountedprice = calculateDiscountedPrice(price, discount);

    let taxamount = calculateTax(discountedprice, taxRate);

    let finalprice = discountedprice + taxamount;

    
    

    return finalprice;
}



//Freeshipping

function isFreeShipping(finalPrice){
       
   if( finalPrice >= 500){
        
    return "Free Shipping";
   }
   else{
    return "Shipping:RS 49";
   }

}


//Get Stock Message

function getStockMessage(status) {

    if (status === "in_stock") {
        return "In Stock";
    }

    else if (status === "limited") {
        return "Limited Stock";
    }

    else if (status === "out_of_stock") {
        return "Out of Stock";
    }
    
    else {
    return "Invalid Stock Status";
   }
   
}



// Calling all six functions

productDetails();

let discountamount = basePrice * discountPercent / 100;


let discountedprice = calculateDiscountedPrice(basePrice, discountPercent);

let taxamount = calculateTax(discountedprice, taxRate);

let finalprice = calculateFinalPrice(basePrice, discountPercent, taxRate);

let shipping = isFreeShipping(finalprice);

let stockmessage = getStockMessage(stockStatus);

// Printing summary

console.log("Discount Amount:", discountamount);
console.log("Discounted Price:", discountedprice);
console.log("Tax Amount:", taxamount);
console.log("Final Price:", finalprice);
console.log("Shipping:", shipping);
console.log("Stock status:", stockmessage);











