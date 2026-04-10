// let names = ["Alex", "Baxa", "Ann", "Timur", "Constantine"]
// let objCar = {
//     color: "red",
//     year: 1992,

// }
// console.log(names[2]);
// console.log(objCar.color);

// let arr = ["Hello", 1,2,3,4,5,6,7,8,9,0, " Cnipt ", " My name is", " years old", "I am "]
// console.log(arr);
// console.log(arr[0] + arr[12] + arr[11] + arr[14] + arr[1] + arr[5] + arr[13]);

let names = ["Alex", "Max", "Ann", "Timur", "Ibrokhim"]
names[1] = 'Maxim'
names.unshift("Shakhina")
names.push("Nikhola")
names.shift()
names.pop()
names.splice()

let indexName = names.indexOf(prompt("Кого удалить " + names))
names.splice(indexName, 1)
console.log(indexName);
