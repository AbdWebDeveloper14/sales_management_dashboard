const sideMenu = document.querySelector('aside');
const menubtn = document.querySelector('#menu_bar');
const closebtn = document.querySelector('#close_btn');

const themetoggler = document.querySelector('.theme-toggler');
menubtn.addEventListener("click", ()=>{
    sideMenu.style.display = "block"
})
closebtn.addEventListener("click", ()=>{
    sideMenu.style.display = "none"
})

themetoggler.addEventListener("click",()=>{
    document.body.classList.toggle("dark-theme-variables")
    themetoggler.querySelector("span:nth-child(1)").classList.toggle("theme-active")
    themetoggler.querySelector("span:nth-child(2)").classList.toggle("theme-active")
    
} )