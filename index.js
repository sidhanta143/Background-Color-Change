
const randomcolor=function(){
    const num='0123456789ABCDEF'
    let color='#'
    for(let i=0;i<6;i++){
        color+=num[Math.floor(Math.random()*16)]
    }
    return color;
        
}
let id;
const change=function(){
   id=  setInterval(changebgcolor,1000)
}
const changebgcolor=function(){
    document.body.style.backgroundColor=randomcolor();
}


    document.querySelector('#start').addEventListener('click',change)
    const stop=function(){
        clearInterval(id)
    }
    document.querySelector('#stop').addEventListener('click',stop)
 
