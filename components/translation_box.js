function renderTranslationBox(){
    const parent = document.getElementById("write-in-lysian");

    parent.classList = "carousel";
    parent.style = "padding: 10px"

    const english = document.createElement("textarea");
    const lysian = document.createElement("textarea");
   
    
    english.type = "text";
    english.addEventListener("input",(event) => {updateTranslation(event.target.value, lysian)})
    english.style = "padding: 10px; font-size: 20px; min-height: 70px"


    lysian.id = "lysian-translation-display"
    lysian.type = "text";
    lysian.disabled = true;
    lysian.classList = "lysian";
    lysian.style = "padding: 10px; resize: none; font-size: 28px;"

    parent.appendChild(english);
    parent.appendChild(lysian);
}

function updateTranslation(value, element){
    element.value = value;
}