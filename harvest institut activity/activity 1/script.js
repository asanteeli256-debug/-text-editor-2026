let editor = document.querySelector("#editor")
let colour = document.querySelector("#c")
let fontsize = document.querySelector("#s")
let fontstyle = document.querySelector("#fs")

//changing color
colour.addEventListener("change", function() {
    let colorValue = colour.value;  

    switch (colorValue) {          
        case "Red":
            editor.style.color = "#c90c0c"; break;  
        case "Blue":
            editor.style.color = "#2563eb"; break;
        case "Gray":
            editor.style.color = "#5f5c5c"; break;
        case "Orange":
            editor.style.color = "#ffae00"; break;
        case "Pink":
            editor.style.color = "#e477c8"; break;
    }
});


//font size

fontsize.addEventListener("change", function() {
    editor.style.fontSize = fontsize.value;
});

// font style
fontstyle.addEventListener("change", function() {
    editor.style.fontFamily = fontstyle.value;
});