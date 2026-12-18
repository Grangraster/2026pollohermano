console.log("real");

var hamburgbutton=document.querySelector(".dropbox")

var hamburgdropdown=document.querySelector(".dropdown");

hamburgbutton.addEventListener("click", function(){
    hamburgbutton.classList.toggle("clicked");
    hamburgdropdown.classList.toggle("clicked");
})



document.querySelector(".Signup").addEventListener("click", () =>  {document.querySelector(".form").classList.toggle("active")})    //signup button
document.querySelector(".CLOSEBUTTON").addEventListener("click", () =>  {document.querySelector(".form").classList.remove("active")})    //signup form-CLOSE button


var form=document.querySelector(".form");

form.addEventListener("submit", (x) => {
    let valid=true;

    x.preventDefault(); // page refresh prevent
    


    //form error checks
    const email = document.getElementById("mail").value; //type email already has some checks, might not even be needed
    const password = document.getElementById("password").value;
    const telephone = document.getElementById("telephone").value;

    



    if(!email.includes("@")){
        document.querySelector(".emailSPAN").textContent ="Invalid Email";
        valid=false;

    } else{document.querySelector(".emailSPAN").textContent ="";}

    if(password.length < 8){
        document.querySelector(".passwordSPAN").textContent ="Must contain at least 8characters";
        valid=false;

    } else{document.querySelector(".passwordSPAN").textContent ="";}

    if(telephone.length !=9 || /[a-zA-Z]/.test(telephone)){     //checks for letters 
        document.querySelector(".phoneSPAN").textContent =" mobile number must contain 9 digits (+995)";
        valid=false;

    } else{ document.querySelector(".phoneSPAN").textContent ="";}


    if(valid){
        
    document.querySelector(".success").textContent ="Sucessfully Created an account";
        
        
        
        
    console.log("form submited")
    
    setTimeout(() => {
        document.querySelector(".success").textContent =" ";
    
    }, 10000);
    
    
    //form.submit()
    };

    

});


//Menu.html
let participants = [{
  id: 0,
  Name: "- deme",
  picture: "happyman.png",
  text: "The Chicken tasted like grape fruit 10/10"
  
},

{
  id: 1,
  Name: "- billy",
  picture: "somerandomdude.jpg",
  text:  "chicken was very chicken" 

 
},
{
  id: 2,
  Name: "lalo",
  picture: "lalo.jpg",
  text: "really nice chicken."   

},

{
  id: 3,
  Name: "nacho",
  picture: "nacho.jpg",
  text: "the chicken man makes some nice chicken"  

},

{
  id: 4,
  Name: "mike",
  picture: "mikefinger.png",
  text: "finger."  

},
{
  id: 5,
  Name: "watermelon",
  picture: "watermelon.jpg",
  text: "watermelon."   

}
];

let i = 0;

const reviewphoto = document.querySelector(".reviewer");
const reviewtext = document.querySelector(".reviewtext")


function reviewrotate(){
    reviewphoto.src=participants[i].picture;
    reviewtext.textContent=participants[i].text;
    
    

    i++;

    if(i >= participants.length)
    {
        i=0;
    }
}

if(reviewphoto && reviewtext){

reviewrotate()

setInterval(reviewrotate, 7000);

}




//location.html
let childbutton=document.querySelector(".childbutton")
let parentdiv=document.querySelector(".parentdiv")

let emptydiv=document.getElementById("defaulted")

childbutton.addEventListener("click", ()=>{
    console.log("child clicked")
})

parentdiv.addEventListener("click", ()=>{
    console.log("parent clicked")

    let text=document.createElement("p");
    text.textContent="parent clicked";

      emptydiv.append(text)
    
})



let childbutton2=document.querySelector(".childbutton2")
let parentdiv2=document.querySelector(".parentdiv2")



childbutton2.addEventListener("click", ()=>{
    console.log("child clicked")
}, true)

parentdiv2.addEventListener("click", ()=>{
    console.log("parent clicked")

    emptydiv.innerHTML=""
    
}, true)






let numbers1=[2,4,6]

let numbers2=[...numbers1,76,62,12]
console.log(numbers2);


let mappednumbers2=numbers2.map(x =>x /2)
console.log(mappednumbers2);


let filterednumbers2=numbers2.filter(x =>x % 4 ==0)
console.log(filterednumbers2);

numbers1.forEach((x)=>{
  console.log(x)
})

//classes OOB



class Moyai{
    
    #name
    #color

    constructor(name, color){
       this.#name=name
       this.#color=color
      

    }

   display(){
    console.log("Moyai Name:"+this.#name)
    console.log("Moyai Color: "+this.#color)
    
   }

   sound(){
      this.#hiddensound()
   }

   thisname(){
    return this.name
   }

   getcolor(){
    return this.color
   }

   #hiddensound(){
    console.log(`${this.#name} sound`)
    
   }

}

class Moyai2 extends Moyai{

  constructor(name, color){
   super(name,color)  
  }

  sound(){
    console.log("second moyai sound overriden")
  }


}

document.querySelector(".classexample").addEventListener("click", ()=>{
let moy=new Moyai("moya", "red")

moy.display()
moy.sound()


let moy2 =new Moyai2("moya2", "green")

moy2.display()
moy2.sound()

})


//promise
let button=document.querySelector(".gamble").addEventListener("click", ()=>{
  let number=Math.floor((Math.random()*10) +1)
  

  let gamblePromise = new Promise((succeed,fail)=>{
  if(number===7){
    succeed("lucky number 7")

  }else{
    fail("you lost")
  }
  }
  )

  gamblePromise.then((result)=>console.log(result)).catch((error)=>console.log(error))
 

})

 
export function fetcher(){
fetch("https://fakestoreapi.com/products")
.then(response=>response.json())
.then(data=>console.log(data))
.catch(error=>console.log(error))
}


