function renderAccount(){
    const container = document.getElementById("accaount-container");
    const info_section = document.createElement("section");
    info_section.classList = "main-section";

    const heading = document.createElement("h2");
    heading.textContent = `Welcome ${Auth.user !== null ? Auth.user.username : ""}!`
    const information = document.createElement("p");
    information.innerHTML = `
    UserId: ${Auth.user.id} <br>
    Username: ${Auth.user.username} <br>
    Display name: ${Auth.user.display_name !== null ? Auth.user.display_name : "<you have yet to choose a name>"} <br>
    `

    info_section.appendChild(heading);
    info_section.appendChild(information);
    container.appendChild(info_section);

}   