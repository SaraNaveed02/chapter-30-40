// QUESTION 1


// let date = new Date()
// document.write(date)

// QUESTION 2
// let array = [
//       "January", "February", "March", "April", "May", "June",
//       "July", "August", "September", "October", "November", "December"
//     ];
// let month = date.getMonth()
// let currentMonth = array[month]
// document.write(currentMonth)

// QUESTION 3
// let dayName= ["monday","tuesday" , "wednesday","thursday","friday","saturday","sunday"]
// let getDay = date.getDay()
// let getName= dayName[getDay].slice(0,3)
// document.write(`today is ${getName}`)

//  QUESTION 4

// let dayName = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
// let date = new Date()
// let getDay1 = date.getDay()
// let getName1 = dayName[getDay1]
// if (getName1.trim() === "saturday" || getName1.trim()=== "sunday" ){
//     document.write("it's fun day")
// }else{
//     document.write("It's working days")
// }

// QUESTION 5

// let date = new Date()
// let getdays = date.getDate()
// if (getdays > 1){
//     document.write(`${getdays} Days of the month`)
// }else if (getdays < 16) {
//     document.write(`${getdays} Last day of month`)
// }else{
//     document.write("sorry!")
// }

// QUESTION 6

// let date = new Date()
// document.write(date + "<br>")
// let milliseconds= date.getTime()
// document.write("Elapsed milliseconds since Jan. 1, 1970 "+milliseconds + "<br>")
// let totalMinutes = Math.floor(milliseconds / (1000 *60 ))
// document.write("Elapsed minutes since Jan. 1, 1970 "+ totalMinutes  )


// QUESTION 7

// let date = new Date()
// let hours = date.getHours()
// if (hours < 12){
//     alert("it AM")
// }else{
//     alert ("it's PM")
// }

// QUESTION 8
// let today = new Date()
// let yesterday = new Date()
// yesterday.setDate(today.getDate() - 1 ) 

// document.write(yesterday)

// QUESTION 9

// let ramadanStart = new Date("June 18,2015")
// let today = new Date()
// let timeDifferent = today.getTime() - ramadanStart.getTime()
// let daysPassed= Math.floor(timeDifferent / (1000 * 60 *60 * 24))
// alert(`${daysPassed} days have passed since 1st Ramadan (June 18, 2015).`);


// QUESTION 10

// let date = new  Date("Jan 01,2015")
// let milliSeconds = date.getTime() 
// let seconds = Math.floor(milliSeconds / 1000)
// document.write(seconds)

// QUESTION 11

// const date1 = new Date();
// document.write(date1)
// const date2 = new Date(date1.getTime() + 60 * 60 * 1000);
// const diffMs = date1 - date2
// document.write(`<br/> i hour ago, it was ${date1}: ${date2}`)


// QUESTION 12

// const today = new Date()
// document.write(today)
// const hunYearBack = new Date()
// hunYearBack.setFullYear(today.getFullYear()- 100 );
// document.write(`<br/> 100 years back: ${hunYearBack} `)


// QUESTION 13

// const userInput = Number(prompt("Enter your age"))
// document.write(userInput)
// const brithYear = new Date();
// brithYear.setFullYear(brithYear.getFullYear()- userInput)
// document.write(brithYear)


// question 14
const customerName = "ABC Customer"
const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
]
const currentMonth = new Date().getMonth()


const numberOfUnits = 410

const chargesPerUnit = 15

const netAmountPayable = (numberOfUnits * chargesPerUnit.toFixed(2))

const latePaymentSurcharge = 350.00

const grossAmountPayable = (parseFloat(netAmountPayable) + latePaymentSurcharge).toFixed(2)

 document.write(`<h2>K-Electric Bill</h2>`);
  document.write(`<b>Customer Name:</b> ${customerName}<br>`);
  document.write(`<b>Month:</b> ${currentMonth}<br>`);
  document.write(`<b>Number of Units:</b> ${numberOfUnits}<br>`);
  document.write(`<b>Charges per Unit:</b> ${chargesPerUnit}<br>`);
  document.write(`<b>Net Amount Payable (within Due Date):</b> ${netAmountPayable}<br>`);
  document.write(`<b>Late Payment Surcharge:</b> ${latePaymentSurcharge.toFixed(2)}<br>`);
  document.write(`<b>Gross Amount Payable (after Due Date):</b> ${grossAmountPayable}<br>`);