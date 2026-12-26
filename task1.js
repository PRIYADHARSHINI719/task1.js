//task1
let student={
    name:"Rajesh",
    age:22,
    course:"java full stack",
    city:"madurai",
}
let subject=["java","python","javascripts"];
student.name=student.name.toUpperCase();
let namelenght=student.name.length;
function displayfunction(){
    console.log("---student detials---");
    console.log("name:",student.name);
    console.log("age:",student.age);
    console.log("course:",student.course);
    console.log("city:",student.city);
    console.log("---subject---");

subject.forEach((subject,index)=>{
    console.log((index +1)+"."+subject);
});
}
displayfunction();

//task2



let customer = {
    name: "Rajesh",
    email: "rajesh@gmail.com",
    city: "Madurai"
};



let products = [
    {
        productName: "Laptop",
        price: 45000,
        quantity: 1
    },
    {
        productName: "Mouse",
        price: 500,
        quantity: 2
    }
];




function displayCustomer() {

    console.log("========== CUSTOMER DETAILS ==========");

    console.log("Name  :", customer.name);
    console.log("Email :", customer.email);
    console.log("City  :", customer.city);
}




function displayProducts() {

    console.log("========== SHOPPING CART =============");

    products.forEach((product, index) => {

        let productName = product.productName.toUpperCase();

        let amount = product.price * product.quantity;

        console.log(
            (index + 1) + ". " +
            productName + " - " +
            product.price + " x " +
            product.quantity + " = " +
            amount
        );

    });
}

function calculateTotal() {

    let total = 0;

    products.forEach((product) => {

        total += product.price * product.quantity;

    });

    return total;
}

function displayBill() {

    console.log("========== FINAL BILL ================");
    console.log("Customer Name :", customer.name);
     console.log("Total Amount  :", calculateTotal());
      console.log("======");
}

displayCustomer();
displayProducts();
displayBill();