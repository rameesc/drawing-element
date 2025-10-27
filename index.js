

console.log("llll")



const box = document.querySelector(".box")
const conatiner = document.querySelector(".container")

let isDragging=false;
let offsetX, offsetY;

box.addEventListener("mousedown",(e)=>{
    isDragging=true;

    console.log(box.offsetTop,'offsetLeft')

    offsetX =e.clientX - box.offsetLeft
    offsetY = e.clientY - box.offsetTop

    box.style.cursor="grabbing"
})


document.addEventListener("mouseup",()=>{
    isDragging=false;
     box.style.cursor="grab"
})

document.addEventListener("mousemove",(e)=>{
   
    if(!isDragging) return
   

    const containerRect = conatiner.getBoundingClientRect()

   

    // let x = e.clientX - containerRect.left - offsetX
    // let y =e.clientY - containerRect.top - offsetY
    let x = e.clientX - containerRect.left 
    let y =e.clientY - containerRect.top 

    x= Math.max(0, Math.min(x,containerRect.width))
    y = Math.max(0, Math.min(y,containerRect.height))

     

       console.log(e.clientX ,"e.clientX")
      console.log(containerRect.left ,"containerRect.left")

      console.log(x,'x')
    console.log(y,'y')
  
    box.style.left=`${x}px`
    box.style.top=`${y}px`
})
