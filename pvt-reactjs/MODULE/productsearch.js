const ps = (products,keyword)=>{
    return products.filter(x=> x.name.toLowerCase().includes(keyword.toLowerCase()));
};
module.exports = ps;