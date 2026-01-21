// console.log("Hello")

// console.log("One")
// setTimeout(()=>{
// console.log("Two")
// },2000)

// console.log("Three")


// let mypromise=new Promise((resolve,reject)=>{
//     let age=15;
//     if(age>18){
//         throw new Error("Hhhhh")
//         resolve("Eligible for voting")
//     }
//     else{
//         reject("Not eligible for voting")
//     }

// })

// console.log(mypromise)

// mypromise.then((msg)=>console.log(msg))
// .catch(e=>console.log(e))
// // .finally(
// //     ()=>console.log("Hiii....Resource closed automatically")
// // )


// async function handlePromise(){
//     try{
//           const result=await mypromise;
//     }catch(e){
//         console.log(e)
//     }
//     finally{

//     }
// }

// handlePromise();


//   const response=fetch("https://fakestoreapi.com/products")
//   response.then(res=>{
//     //console.log(res);
//     res.json().then((jsonData)=>{
//         console.log(jsonData)
//     }).catch(e=>{
//         console.log(e)
//     })
//   })

const container=document.getElementById('container');
const button=document.getElementById('btn');
const loader=document.getElementById('loader');
console.log(button);
//console.log(container)
let html=""
async function getData(){
 try{
    loader.innerHTML='<h2>Data is loading...</h2>'
 const response=await fetch("https://fakestoreapi.com/products")
         const jsonres=await response.json();

         jsonres.map((ele)=>{
        html+=`<div><h2>${ele.id}</h2>
                   <h2>${ele.title}</h2>
                         </div>`
         })
         console.log(jsonres[0].title) 

         //container.innerHTML=`<h2 style='color:red'>${jsonres[0].title}</h2>`
         container.innerHTML=html;
}catch(e){
console.log(e)
 }
 finally{
    loader.innerHTML="";
 }   
}

button.addEventListener('click',()=>getData())
//  getData();