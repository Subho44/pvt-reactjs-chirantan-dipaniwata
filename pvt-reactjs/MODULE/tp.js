const total = (...numbers)=>{
    return numbers.reduce((sum,num)=>sum+num,0);
};
module.exports = total;