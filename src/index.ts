//npm run build

import { fetcher } from "../javium.js";

document.querySelector(".fetched")?.addEventListener("click", ()=>fetcher())


enum equipment{
    drills,
    phone,
    bottle
}

interface real{
    name: string
    value: number
    real : boolean | string    
    carrying? : equipment
    fact?: any

}

let jonathan : real={
    name: "john",
    value: 23,
    real: true

}

let caterpillar : real={
    name:"willy",
    value: 321,
    real: false,
    carrying: equipment.drills,
    fact:"might be real"
}


let input= document.querySelector<HTMLInputElement>("#field")
let savebutton=document.querySelector(".save")



savebutton?.addEventListener("click", ()=>{
    document.cookie="username="+input?.value+"; path=/"
})




if(input){
    input.value =document.cookie.split("=")[1] || ""
}

