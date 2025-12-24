// function transferMoney(event)
// {
//     return new Promise((resolve,reject)=>
//     {
//         let isTrue=true;
//         if(isTrue)resolve('Process completed');
//         else{
//             reject('not completed');
//         }
//     });
// }
// transferMoney(event).then((msg)=>console.log(msg)).catch();


function transferMoney(event) {
    event.preventDefault();
    let cash = document.getElementById('Amount').value;
    new Promise((resolve, reject) => {
        document.write('Processing');
        if (cash <= 5000) {
            setTimeout(() => resolve('Transaction successful'), 2000)
        }
        else {
            reject('Limited exceeded');
        }
    })
        .then((msg) => document.write(msg))//html page la output varum
        .catch((msg) => console.log(msg))//browser page la output varum 
    //we can use both types
}



async function transaction() {
    try{//may be error occur in that code 
    await validation();
    await transferMoney(event);//expection find pana ithu object ah create pani throw panum

    }
    catch(err)//it will only executed only when error occurs
    {
     document.write("Internal Server Error",err);
    }
    finally{
console.log("working");
    }
}


function validation()
{
    let pin=123;
    return new Promise((resolve,reject)=>{
        if(pin==123)
        {
            resolve("Login Successful");
        }
        else{
            reject("Login Failed");
        }
    })
}

