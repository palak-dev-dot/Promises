//promise se best soluation aaya
// async and aawit mtlb then and catch se bachne liye hm use karte h async and await
//promise me v thoda chaining ho rhi thi

//kuchh task h--->
//  jo hme like same order me call karwana h thik h

//checkInventory()
//createOrder()
//chargePayment()
//sendInvoice()

//code dikhega synchronus code jaisa likha h lekin jo excution hota h wo asynchronous tareeki se excute hota h

function checkInventory() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("checking the inventary");

      resolve();
    }, 2000);
  });
  return promise;
}

function createOrder() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("order created");

      resolve();
    }, 2000);
  });
  return promise;
}

async function main() {
  setTimeout(() => {
    console.log("other req is processing");
  }, 3000);
  await checkInventory();
  //await---> mtlb next line ka jo code h usko excute mt karna isi line pe wait karo
  await createOrder();
}
main();
