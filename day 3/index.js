//  /console.log('Hello World');
// // variable declaration
// //  var college="KIT";
// //  let number;
// //  const pi = 3.14;
// // // var college="PSG";
// // // console.log(college);
// // // console.log(pi);
// // // console.log(number);



// let lang='javascript';
// let isverified=true;
// let age=25;
// let price=99.99;
// age="25 year";//dynamic
// age=Number(age);//type conservation
// age=String(age);// type conservation
// console.log(typeof age);

// function greetFromScript()
// {
//     let number=10;
//     let count=20;
//     //console.log("Total:",number+count)
//     return number + count ;
// }
// var ans= greetFromScript();
// console.log("Answer from script",ans);


// function greetFromScript(number = 20)
// {
//     //arg
//     let count =20;
//     console.log("Total",count + number);
// }
// greetFromScript(50);//paratmeter
//  greetFromScript();

function login()
{
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;

    if(username=="admin" && password=="admin123")
    {
        console.log("Username:",username);
        console.log("Password:",password);
        alert("✔ Login Successful");
    }
     else  
        {
            if (username !="admin" && password !="admin123")
            {
                alert("❌Login Failed");
            }
            
        else if(username != "admin")
            {
                alert("❌Invalid Username");
            }
            else if (password != "admin123")
            {
                alert("❌Invalid Password")
            }
        }
    }

//     if(password.length<6)
//     {
//         alert("Password must be at least 6 characters long");
//     }
//     if(username === "")     
//     {
//         alert("Username cannot be empty");
//     }

// function addpronoun(username)
// {
// username="Ms."+username;
// return username;
// }
// let name=addpronoun('Alice')
// console.log(name)

//  let name=(username)=>
//  {
//     username="Ms."+ username;
//     return username;
//  }
//  console.log(name("Alice"))
 
//  document.addEventListener("keypress",(event)=>{
//     console.log("key",event.key);
//  });




//  let vowel = (string) => {
//     let count = 0;
//     let vowels = "aeiouAEIOU";

//     for (let char of string) {
//         if (vowels.includes(char)) {
//             count += 1;
//         }
//     }
//     return count;
// }

// console.log(vowel("Rakshitha"));



// let vowel=(string)=>
// {
//     let arr=string.split("");
//     var c=0;
//   for(var i=0;i<string.length;i++){
//     if(string[i]=="a" || string[i]=="e" || string[i]=="i" || string[i]=="o" || string[i]=="u" || string[i]=="A" || string[i]=="E" || string[i]=="I" || string[i]=="O" || string[i]=="u" ){
//         c=c+1;
//     }
//   }
//   return c;
// }
// console.log(vowel("Rakshitha"));

