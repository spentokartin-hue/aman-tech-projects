// ===============================
// AMAN TECH - script.js
// ===============================

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// Reveal cards while scrolling

const cards = document.querySelectorAll(".card");

function revealCards(){

    const trigger = window.innerHeight * 0.85;

    cards.forEach(card=>{

        const top = card.getBoundingClientRect().top;

        if(top < trigger){

            card.style.opacity="1";
            card.style.transform="translateY(0)";
        }

    });

}

window.addEventListener("scroll", revealCards);

revealCards();


// Scroll to top button

const topBtn = document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="20px";
topBtn.style.right="20px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#00e5ff";
topBtn.style.color="#000";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.boxShadow="0 10px 25px rgba(0,0,0,.4)";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// Hero typing effect

const heroTitle=document.querySelector(".hero h1");

if(heroTitle){

const txt=heroTitle.innerHTML;

heroTitle.innerHTML="";

let i=0;

function type(){

if(i<txt.length){

heroTitle.innerHTML+=txt.charAt(i);

i++;

setTimeout(type,40);

}

}

type();

}


// Footer year

const footer=document.querySelector("footer p");

if(footer){

footer.innerHTML="© "+new Date().getFullYear()+" AMAN TECH | Arduino • IoT • Robotics";

}


console.log("AMAN TECH Website Loaded Successfully");