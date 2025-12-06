//to handle error in promises we use catch() in reject case

function checkInventory() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("checking the inventary");
      //suppose yha pe error agyi toh hm reject function ko call karte h
      reject("failed inventary");
    }, 2000);
  });
  return promise;
}

function main() {
  checkInventory()
    //reject function ko handle karne ke liyye hm use karte h catch maethod k
    .catch((err) => {
      console.log("err", err);
    });
  console.log("other requests processing");
}

main(); // <--- This was missing
