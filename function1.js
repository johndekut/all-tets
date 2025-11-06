// //Rest operator 
// const user = {
//   name: "John",
//   phone: "0823378754",
//   displayname: "jonte",
//   id: crypto.randomUUID()
// }
// console.log(user)

// //rest operator --delete name and id then return the rest
// const {name, id, ...rest } = user
// console.log(rest)


// //array destructuring
// const splitName= (name) => {
//   return name.split(" ")
// }
// const [a, b] = splitName("John muchiri")
// console.log(a);




//object destructuring
const students = [
  {
    name: "John muchiri",
    email: "jones@gmail.com",
    total_amount: 5000,
    total_paid: 2200
  },
  {
    name: "Alex liam",
    email: "alekkoo@gmail.com",
    total_amount: 5000,
    total_paid: 450
  }, {
    name: "James Mworia",
    email: "makomele@gmail.com",
    total_amount: 5000,
    total_paid: 2000
  }, {
    name: "Joseph kimani",
    email: "joseph@gmail.com",
    total_amount: 5000,
    total_paid: 3500
  }
]


function sendReminder() {
  for (let i = 0; i < students.length; i++) {
    //construct the message
    //objects destructured --all name, total_unpaid, email belong to a student at id i
    const { name, email, total_amount, total_paid } = students[i]
    const message = `Hello ${name}, please pay your balance of ${total_amount - total_paid}`

    sendEmail(email, message)
  };

}
function sendEmail(email, message) {
  console.log(email)
  console.log(message)
}

const Withdraw = (withdrawalAmount, balance) =>{
if(withdrawalAmount> balance){
  console.log("Not enough Money in your account!");
  return; //stop here, dont proceed to withdraw
}
withdrawalAmount < balance;
console.log("withdrawal successsful")
}
const withdrawalAmount = 400;
const balance= 10;

Withdraw()