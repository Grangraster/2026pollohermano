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
    
    
    };

    

});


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

reviewrotate()

setInterval(reviewrotate, 7000);



