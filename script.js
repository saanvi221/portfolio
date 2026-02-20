// Typing Effect
const text = ["Web Developer", "Machine Learning Enthusiast", "Flask Developer"];
let index = 0;
let charIndex = 0;
const typing = document.querySelector(".typing");

function type(){
    if(charIndex < text[index].length){
        typing.innerHTML += text[index].charAt(charIndex);
        charIndex++;
        setTimeout(type,100);
    }else{
        setTimeout(erase,1000);
    }
}

function erase(){
    if(charIndex > 0){
        typing.innerHTML = text[index].substring(0,charIndex-1);
        charIndex--;
        setTimeout(erase,50);
    }else{
        index = (index+1)%text.length;
        setTimeout(type,500);
    }
}

type();

// Scroll Reveal
window.addEventListener("scroll",()=>{
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el)=>{
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        if(revealTop < windowHeight - 100){
            el.classList.add("active");
        }
    });
});

// Animate Skill Bars
window.addEventListener("scroll",()=>{
    document.querySelectorAll(".bar div").forEach(bar=>{
        const rect = bar.getBoundingClientRect();
        if(rect.top < window.innerHeight){
            bar.style.width = bar.getAttribute("data-width");
        }
    });
});