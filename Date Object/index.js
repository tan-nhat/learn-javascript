const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturtday',
];

// const date = new Date();
const date = new Date('1/12/2024');
// console.log(date);
const moth = date.getMonth();

console.log(months[moth]);

const day = date.getDay();

console.log(days[day]);
console.log(date.getDate());
console.log(date.getFullYear());

const sentence = `${days[day]}, ${date.getDate()}, ${months[moth]}, ${date.getFullYear()}`;
console.log(sentence);

document.body.innerHTML = sentence;