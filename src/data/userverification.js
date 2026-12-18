const customer ='customer'

export function getUsers(){
    const data=  localStorage.getItem(customer)
    if(!data||data === 'undefined'){
        return[]}
    try{

       return JSON.parse(data);
    }catch(e){
        return []       
    }

}

export function saveUsers(user){
    const newUser = getUsers();
    const customers = Array.isArray(user)
        ? [...newUser, ...user]
        : [...newUser, user];
    localStorage.setItem(customer,JSON.stringify(customers))
}

export function  removeItem(){
    localStorage.removeItem(customer)
}