//Question---> checkInventory ke baad next wali function usi order me excute/call karwaani hai
//task--->
//checkInventory()
//cretaeorder()
//chargePayemnt()
//sendInvoice()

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
  checkInventory();
  createOrder();

  console.log("other request processing....");
}

main();
