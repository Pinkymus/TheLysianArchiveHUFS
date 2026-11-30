function renderBubbleBackground(images, element_id) {

    let parent = document.getElementById(element_id);

    let container = document.createElement("div");
    container.className = "bubble-container";

    for (const url of images) {

        let image = document.createElement("div");
        image.className = "bubble-image";

        image.style = `
            background-image: url('${url}');

            --start-x: ${randomBetween(0, 90)}%;
            --size: ${randomBetween(60, 140)}px;
            --duration: ${randomBetween(8, 20)}s;
            --delay: ${randomBetween(0, 15)}s;
            --drift: ${randomBetween(-80, 80)}px;
            --opacity: ${randomBetween(0.5, 0.7)};
        `;

        container.appendChild(image);
    }

    parent.appendChild(container);
}

function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}