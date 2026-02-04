alert("new.js запустился");
const users = [
{ id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
{ id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
{ id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
{ id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];
//1
function getActiveUsers(users) {
    const NewUsers = users.filter(user => user.isActive);
    return NewUsers
}

//2
const getUserNames = users => users.map((user) => user.name)

//3
function findUserById(id, users) {
    return users.find((user) => user.id === id) || null
}

//4
function getUsersStatistics(users) {
    const stata = {
        total: 0,
        active: 0,
        inactive: 0
    }
    return users.reduce((acc, user) => {acc.total +=1 
    if (user.isActive) {
        acc.active += 1
    } else {
        acc.inactive += 1
    }return acc}, stata)

}

//5
function getAverageAge(users) {
    if (users.length === 0) {
        return 0
    } 
    const allAges = users.reduce((acc, user) => acc + user.age, 0) 
    return allAges /users.length
    
}
//6
function groupUsersByCity(users){
    const cities = [];
    return users.reduce((acc, user) =>  
    {
        const city = user.city;

        if (!acc[city]) {
            acc[city] = [];
        }

        acc[city].push(user);
        return acc;
    }, {});
}

console.log(getActiveUsers(users));
console.log(getUserNames(users));
console.log(findUserById(users, 3));
console.log(getUsersStatistics(users));
console.log(getAverageAge(users));
console.log(groupUsersByCity(users));