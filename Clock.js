const hourPointer = document.querySelector("#Hpointer");
const minutePointer = document.querySelector("#Mpointer");
const secondPointer = document.querySelector("#Spointer");

function clock() {
  const currentTime = new Date();
  let hour = currentTime.getHours();
  hour = (hour / 12) * 360;
  let minute = currentTime.getMinutes();
  minute = (minute / 60) * 360;
  let second = currentTime.getSeconds();
  second = (second / 60) * 360 + (minute / 60) * 6;
  hourPointer.style.transform = `rotate(${hour}deg)`;
  minutePointer.style.transform = `rotate(${minute}deg)`;
  secondPointer.style.transform = `rotate(${second}deg)`;
}
function updateDate() {
  const day = document.querySelector("#day");
  const month = document.querySelector("#month");
  const year = document.querySelector("#year");

  const currentDate = new Date();
  const currentDay = currentDate.getDate();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const months = [
    "JUN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DES",
  ];
  day.innerText = currentDay;
  month.innerText = months[currentMonth];
  year.innerText = currentYear;
}
setInterval(() => {
  clock();
  updateDate();
});
