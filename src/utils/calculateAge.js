function calculateAge(dateOfBirth){

const birthDate = new Date(dateOfBirth);

const today = new Date();

let years =
today.getFullYear() -
birthDate.getFullYear();

let months =
today.getMonth() -
birthDate.getMonth();

let days =
today.getDate() -
birthDate.getDate();


if(days < 0){

months--;

let previousMonth =
new Date(
today.getFullYear(),
today.getMonth(),
0
);

days += previousMonth.getDate();

}


if(months < 0){
    years--;
    months += 12;
}


return {
years,
months,
days
};

}


export default calculateAge;