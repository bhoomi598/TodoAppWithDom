let btn=document.querySelector('button');
let inp=document.querySelector('input');
let ul=document.querySelector('ul');
 
btn.addEventListener("click",function(){
    let item=document.createElement("li"); //6,7and 8 line show the print the input in the ui
    item.innerText=inp.value;

    let delBtn=document.createElement('button');
    delBtn.innerText='delete';
    delBtn.classList.add('delete');
    item.appendChild(delBtn)
    
    ul.appendChild(item);
    console.log(inp.value);
    inp.value="";   //this for after the add task then reset the input

})

let delBtns=document.querySelectorAll(".delete")
for(delBtn of delBtns){
    delBtn.addEventListener("click",function(){
        
    })
}