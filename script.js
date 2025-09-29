function table(){
    let tables = document.getElementById('tables')
    let table =Number(tables.value);
    let num=10;
    if (tables.value===""){
        alert("Please Enter Number")
    }
    else{
    let msg = document.getElementById('msg')
    msg.innerHTML = ""
    for (let i =1;i<=num;i+=1){
        msg.innerHTML += `${table}  x  ${i}  =  ${table*i}<br>`;
        msg.style.border = "3px solid green";
        msg.style.borderRadius = "3px";
        msg.style.backgroundColor = "black"
        msg.style.color = "white";
            
    }
    }
    
}