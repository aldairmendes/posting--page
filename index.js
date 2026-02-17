const todosList = document.querySelector("#todos-list");
const form = document.querySelector("#form-user");

const renderPost = (data) => {
    const li = document.createElement("li");
    const h2 = document.createElement("h2");
    const p = document.createElement("p");

    h2.textContent = data.title;
    p.textContent = data.body; 

    li.appendChild(h2);
    li.appendChild(p);
    
    todosList.prepend(li);
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const tituloValue = e.target.title.value;
    const conteudoValue = e.target.content.value;

    const data = {
        title: tituloValue,
        body: conteudoValue,
        userId: 1
    };

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then(response => response.json())
    .then(json => {
        console.log("Sucesso ao postar:", json);
        renderPost(json);
        
        form.reset();
    })
    .catch(error => console.error("Erro na requisição:", error));
});