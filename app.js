function getInput(){
    var n1 = +prompt("Enter Your num 1")
    var op = +prompt("Enter Your op")
    var n2 = +prompt("Enter Your num 2")
    var checktype = numcheck(num1,num2)
    if (checktype == true) {
        var res
        ltnum  = opcheck(num1,num2,op)
        if (resultnum!=null) {
            Document.writein(`"Number 1 : " ${n1} (br)`)
            Document.writein(`"Number 2 : " ${n 2} (br)`)
            Document.writein(`${n1} ${n2} ${op} "=" ${resultnum} `)
    
            
        }
    }
    else{
        alert("Enter only number")
    
    
    }

    
}


function numcheck(a,b) {
    if (isNaN(a) || isNaN(b) || a=="" || b =="") {
        return false
        
    }
    else{return true

    }  
}



function opcheck(a,b,op){
    if (op == "+") {
        return add(a,b)
    }
    if (op == "-") {
        return sub(a,b)
    }
    if (op == "*") {
        return mult(a,b)
    }
    if (op == "/") {
        return dev(a,b)
    }

}
function add(a,b) {
    return a + b
    
}
function sub(a,b) {
    return a - b
    
}
function mult(a,b) {
    return a * b
    
}
function dev(a,b) {
    return a / b
    
}

getInput()