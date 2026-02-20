var menuContainer=document.getElementById("menu");
var menu=document.getElementById("menu-nav");
var menuBar=document.getElementById("menuBar");
var closeBar=document.getElementById("closeBar");
menuContainer.addEventListener("click",()=>{
    menu.classList.toggle("active");
    if(menu.classList.contains("active")){
    menuBar.style.display="none";
    closeBar.style.display="block";
}
else{
    menuBar.style.display="block";
    closeBar.style.display="none";
}
});



