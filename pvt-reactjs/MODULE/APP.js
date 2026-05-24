const math = require("./math");
const user = require("./user");
const palyer = require("./palyer");
const showuser = require ("./showuser");
const marray = require("./maarray");
const tp = require("./tp");
const map = require("./map");
const filteruser = require("./filteruser");
const productsearch = require("./productsearch");

console.log(math.add(5,7));
console.log(math.mul(5,7));
console.log(math.sub(5,7));
console.log(`${user.name} - ${user.age} - ${user.team}`);
console.log(palyer);
console.log(showuser({
    name:"raj",
    email:"r@gmail.com",
    password:"erty456667"
}));
console.log(marray([1,2],[6,7]));
console.log(tp(10,40,50,60));
console.log(map([1,2,3,4,5]));
const users = [
    {name:'A',age:20},
    {name:'B',age:60},

];
console.log(filteruser(users));
const products = [
{name:"laptop"},
{name:"mobile"},
{name:"tab"},

];
console.log(productsearch(products,"ta"));