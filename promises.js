let myPromise = new Promise((resolve, reject) => {
    let success = true;
    if(success) {
        resolve("task completed")
    }
    else {
        reject("task failed")
    }
})

myPromise
  .then((message) => {
    console.log(message); // runs when resolved
  })
  .catch((error) => {
    console.log(error);   // runs when rejected
  });


function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data received");
    }, 2000);
  });
}

fetchData().then((data) => console.log(data));

fetchData()
  .then((data) => {
    console.log(data);
    return "Processing data...";
  })
  .then((msg) => {
    console.log(msg);
  })
.catch((error) => console.log(error));

