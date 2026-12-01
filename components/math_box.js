function renderMathBox() {
    const parent = document.getElementById("math-in-base12");

    const heading = document.createElement("div");
    const math = document.createElement("div");

    parent.appendChild(heading);
    parent.appendChild(math);
    parent.style = "text-align: center;"

    /* Heading Part */
    heading.classList = "carousel";
    heading.style = "padding: 10px; padding-bottom: 0px;"

    const spacer = document.createElement("div");
    spacer.style = "flex:6";

    const base10 = document.createElement("div");
    base10.textContent = "Base 10";
    base10.style = "flex:2";
    
    const base12 = document.createElement("div");
    base12.textContent = "Base 12";
    base12.style = "flex:2";
    
    const baseLysian = document.createElement("div");
    baseLysian.textContent = "Lysian Number";
    baseLysian.style = "flex:2";

    heading.appendChild(spacer);
    heading.appendChild(base10);
    heading.appendChild(base12);
    heading.appendChild(baseLysian);
    

    /* Math Part */

    math.classList = "carousel";
    math.style = "padding: 10px; padding-top: 0px; font-size: 22px;"

    const a = document.createElement("input");
    a.id = "math-a";
    a.style = "flex:2";

    const b = document.createElement("input");
    b.id = "math-b";
    b.style = "flex:2";


    const result =  document.createElement("input");
    result.id = "math-result"
    result.disabled = true;
    result.style = "flex:2";
    
    const result12 =  document.createElement("input");
    result12.id = "math-result-12"
    result12.disabled = true;
    result12.style = "flex:2";
    
    const result_lysian =  document.createElement("input");
    result_lysian.id = "math-result-lysian";
    result_lysian.classList = "base12";
    result_lysian.disabled = true;
    result_lysian.style = "flex:2";
    
    
    const equal = document.createElement("p");
    equal.textContent = "🟰";
    equal.style = "flex:1";
    
    const operand = document.createElement("select");
    for (const operator of ["✖️", "➕", "➖", "➗"]) {
        operand.add(new Option(operator, operator));
    }
    operand.style = "flex:1; font-size: 25px";
    
    const update = () => {
        calculate(a.value, b.value, operand.value, result, result12, result_lysian);
    };

    a.addEventListener("input", update);
    b.addEventListener("input", update);
    operand.addEventListener("change", update);


    math.appendChild(a);
    math.appendChild(operand);
    math.appendChild(b);
    math.appendChild(equal);
    math.appendChild(result);
    math.appendChild(result12);
    math.appendChild(result_lysian);
}

function calculate(a, b, operand, result_element, result_12_element, result_lysian_element) {

    if (
        a.trim() === "" ||
        b.trim() === "" ||
        !Number.isFinite(Number(a)) ||
        !Number.isFinite(Number(b))
    ) {
        result_element.value = "";
        result_12_element.value = "";
        result_lysian_element.value = "";
        return;
    }

    a = Number(a);
    b = Number(b);

    let result;

    switch (operand) {
        case "✖️":
            result = a * b;
            break;

        case "➕":
            result = a + b;
            break;

        case "➖":
            result = a - b;
            break;

        case "➗":
            if (b === 0) {
                result_element.value = "Undefined";
                result_12_element.value = "Undefined";
                result_lysian_element.value = "Undefined";
                return;
            }

            result = a / b;
            break;
    }

    result_element.value = result.toString(10).toUpperCase();
    result_12_element.value = result.toString(12).toUpperCase();
    result_lysian_element.value = result.toString(12).toUpperCase();
}