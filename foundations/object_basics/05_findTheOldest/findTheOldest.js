const findTheOldest = function(arr) {
    const getAge=(person)=>{
        const end = person.yearOfDeath?? new Date().getFullYear();
        return end - person.yearOfBirth;
    }


    const oldestPerson = arr.reduce((oldest,current)=>{
        return getAge(current)>getAge(oldest)?current:oldest;

    })

    return oldestPerson;

};

// Do not edit below this line
module.exports = findTheOldest;
