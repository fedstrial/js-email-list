const appendEmails = () => {
    for (let i = 0; i < 10; i++) {
        axios
            .get('https://flynn.boolean.careers/exercises/api/random/mail')
            .then(response => document.getElementById("email-list").innerHTML += `<li>${response.data.response}</li>`)
            .catch(error => console.log(error))
    }
}

const createParent = () => {
    const body = document.querySelector("body")
    const list = document.createElement("ul")

    list.id = "email-list"

    body.appendChild(list)
}

createParent()
appendEmails()