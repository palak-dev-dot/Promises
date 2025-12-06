//order ki problem ko fix karne ke liye jb bhi promises use karte h
//jo bhi function call hota h uske uper .then() ka use karte h

function checkInventory() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("checking the inventary");
      //ye log sucessfull hota h toh resolve ko call karte hain
      //kaam sucessfull ho chuka h
      resolve();
    }, 2000);
  });
  return promise;
}

function createOrder() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("order created sucessfully");
      //ye log sucessfull hota h toh resolve ko call karte hain
      //kaam sucessfull ho chuka h
      resolve();
    }, 1000);
  });

  return promise;
}

function main() {
  checkInventory().then(() => {
    console.log("Inventary done");
    createOrder();
  });

  console.log("other request processing....");
}

main();
