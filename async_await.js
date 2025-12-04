function getUserDetails(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({userroll: id})
        }, 2000)
    })
};

const myFun = async() => {
    console.log("123");
    const result = await getUserDetails("456");
    console.log(result);
    console.log("789");
};
myFun();


//not using await and async
console.log("133");
setTimeout(() => {
    console.log("456");
}, 2000)
console.log("789")

const getUser = () => {
    return new Promise((resolve, reject) => {

    })
}