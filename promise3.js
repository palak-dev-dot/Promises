//yha pe hum chaining nhi kr rhe h direct refernce de rhe h function ka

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
function chargePayemnt() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("charging the payment");
      //ye log sucessfull hota h toh resolve ko call karte hain
      //kaam sucessfull ho chuka h
      resolve();
    }, 2000);
  });

  return promise;
}

function sendInvoice() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("sending the invoice");
      //ye log sucessfull hota h toh resolve ko call karte hain
      //kaam sucessfull ho chuka h
      resolve();
    }, 1000);
  });

  return promise;
}

function main() {
  // yha pe phle checkInventory function excute hoga then createorder function
  checkInventory().then(createOrder).then(chargePayemnt).then(sendInvoice);

  //createOrder function ko call nhi kiya gya uper sirf hmne refernce diya h
  console.log("other request processing");
  //yha pe hmra main thread block nhi ho rha h
}

main();
