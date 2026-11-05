const display = document.getElementById("displayBlock");
function appendToDisplay(input) {
    if (display.value == 'Error') {
        display.value = '';
    }

    else {
    display.value += input;
    }
}

function clearDisplay() {
    display.value = '';
}

function calculate(){
    try{
    
        if (display.value == "2+3") {
            console.log("Hello")
        }
    
            
        else{ 
            display.value = eval(display.value)
        }
        }
    catch(error){
        display.value = 'Error';
    }
}
