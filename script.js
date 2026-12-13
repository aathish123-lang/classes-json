//  USER MANAGEMENT SYSTEM // 13.1

// class User {
//     constructor(username, age, mobileNumber) {
//         this.username = username;
//         this.age = age;
//         this.mobileNumber = mobileNumber;
//     }

//     getUserDetails() {
//         return (`USERNAME:${this.username},AGE:${this.age},MOBILENUMBER:${this.mobileNumber}`);
//     }
//     isAdult(){
//         if (this.age>=18) {
//             return true;
//         } else {
//             return false;
//         }
//     }

// }

// const user1 = new User("Alice", 25, "9876543210");
// const user2 = new User("Bob", 30, "8765432190");
// const user3 = new User("Charlie", 17, "7654321890");

// const users = [user1, user2, user3];

// for (let i = 0; i < users.length; i++) {
//     console.log(users[i].getUserDetails());
//     console.log("Adult:",users[i].isAdult());
// };




// WORKING ITH JSON DATA // 13.2

const jsonData = `[
{
"username":"Alice",
"age":25,
"mblNum":"9876543210"
},

{
"username":"Bob",
"age":30,
"mblNum":"8765432190"
},

{
"username":"Charlie",
"age":17,
"mblNum":"7654321980"
}

]`

const user = JSON.parse(jsonData);

for (let i = 0; i < user.length; i++) {
    console.log(user[i].username,user[i].age,user[i].mblNum);
};

const jsonOutput = JSON.stringify(user);
console.log(jsonOutput);
