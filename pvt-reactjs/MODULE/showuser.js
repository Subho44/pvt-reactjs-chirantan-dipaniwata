const showuser = (user)=>{
    const {name,email,password}= user;
    return `Name:${name}, Email:${email}, password:${password}`;
};
module.exports = showuser;