//PROMISES---->
// ab yha pe kiase pta chalega ki ye kaam ho chuka h order kaise maintain karenge

//promise ke function ke ander resolve naam ki function hoti h or reject naam ki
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

function main() {
  checkInventory();
  console.log("other request processing....");
}

main();
