function fun1(fun2) {
    console.log("fun1");
    fun2();
}
function fun2() {
    console.log("fun2");
}
fun1(fun2);



function getUserDetails(id, callback) {
    callback({
        userRoll:"231"
    })
}
function getUserSubjects(userRoll, callback) {
    console.log("getting user subjects by roll number", userRoll);
    callback({subid: "en-1"});
}
function getUserMarks(userSubId) {
    console.log("getting user marks with id", userSubId);
}
getUserDetails("123",function(userRoll){
    getUserSubjects(userRoll, function(userSubId){
        getUserMarks(userSubId);
    })
})




function greet(name) {
    console.log("hello :"+name);
}
function userPresent(callback) {
    let username = "sanjay";
    callback(username);
}
userPresent(greet);

setTimeout(function() {
    console.log("this runs after two seconds");
},2000)
