var font_size = 100;

document.body.onkeydown = function(keypress_event){
    var key = keypress_event.key;
    if (key.length !== 1) {
        return;
    }

    var new_element = document.createElement("h1");
    new_element.innerHTML = key;
    new_element.classList.add("spin-in");

    font_size = font_size + 10;
    new_element.style.fontSize = font_size + "px";

    document.body.appendChild(new_element);
};
