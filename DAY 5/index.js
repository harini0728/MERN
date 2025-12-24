// function login(event)
// {
//     // event.preventDefault();
//     let username=document.getElementById("username").value;
//     let password=document.getElementById("password").value;

//     if(username=="admin" && password=="admin123")
//     {
//         console.log("Username:",username);
//         console.log("Password:",password);
//         window.location.href="icons.html";
//         alert("✔ Login Successful");
//     }
//      else  
//         {
//             if (username !="admin" && password !="admin123")
//             {
//                 alert("❌Login Failed");
//             }
            
//         else if(username != "admin")
//             {
//                 alert("❌Invalid Username");
//             }
//             else if (password != "admin123")
//             {
//                 alert("❌Invalid Password")
//             }
//         }
//     }



//     let employee={
//         name:"Jhon",
//         age:30,
//         company:"ABC Corp"
//     };
//     employee.company="Infosys";
//     console.groupCollapsed(employee.company);
//     let language=["JavaScript","Python","Java"]
//     console.log(language);
//     let number=10;
//     console.log(number);

//     console.log("Employee Details:",employee.name,employee)

//     function student (name,dept,score)
//     {
//         this.name=name;
//         this.dept=dept;
//         this.score=score;
//         console.log("Student Details:",this.name,this.dept,this.score)
//     }
//     console.log (student("Harini","CSE",85));


//     class Car{
//         constructor(brand,model,year)
//         {
//             this.brand=brand;
//             this.model=model;
//             this.year=year;
//         }
//     }
//      displayInfo()
//      {
//         console.log(`Car: ${this.brand} ${this.model},Year:${this.year}`)
//     }
     

//     var myCar=new Car("Toyota","Camry",2020);
//     myCar.displayInfo();
//     var myCar=new Car("Honda","Civic",2019);
//     myCar.displayInfo();


// function busBooking()
// {
//   return new Promise((resolve,reject)=>
//   {
// let isBooked=true;
// if(isBooked)
// {
//     setTimeout(()=>{
//         resolve("Bus booked successfully after delay");
//     },3000);
// }
// else{
//     reject("Bus booking failed");
// }
// });
// }

// busBooking()
// .then((message)=>
// {
//     console.log(message);
// })
// .catch((error)=>
// {
// console.log(error);
// })


function login(username,password)
{
    return new Promise((resolve,reject)=>{
    });
}
login(
    document.getElementById("username").value,
    document.getElementById("password").value
)
.then((msg)=>console.log(msg))
.catch((err)=>console.log(err))


async function statusCall()
{
    try{
        console.log("Fetching status...");
        await fetchData();
        console.log("Status fetched");
        console.log("Status fetched:");
    }catch(error)
    {
        console.log(error)
    }
}
statusCall();

function fetchData()
{
    return new Promise
}



 async function statusCall()
{
    try{
        await fetchData();
    }catch(error){}
}
statusCall();


asyn function statusCall(){
    try{
        let data=await fetchData();
        console.log(data);
    }catch (error)
    {
        console.log(error)
    }
}
statusCall();


//finally 