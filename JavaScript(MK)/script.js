class Student{
    name = "Swarnamayee Panda";
    dob = '12-08-2006';
    show(){
        return "Hello, I am a student";
    }

    getName(){
        return this.name;
    }
    // roll = '79';
    // branch = "ITM";
    // year = '2024-2027';
    // clg = "LIT";
}
//[ obj = new Student();
// console.log(obj);
// obj.village = "Badaberana";
// console.log(obj);
//]

obj = new Student();
console.log(obj);
console.log(obj.show());
console.log(obj.getName());

// [document.write(obj.name , "<br>");
// document.write(obj.dob, "<br>");
// document.write(obj.roll, "<br>");
// document.write(obj.branch, "<br>");
// document.write(obj.year, "<br>");
// document.write(obj.clg, "<br>");
//]


// [for (x in obj) {
//     document.write(obj[x], "<br>");
// }
//]


