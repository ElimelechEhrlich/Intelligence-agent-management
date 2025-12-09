import {question} from "readline-sync"

function get_user_details() {
    const user_name = question(`user name: `)
    const password = question(`password: `)
    return user_name, password
}

function get_choicesfield_and_check(choices) {
    console.log(`choices: `)
    choices.forEach((choice, i) => console.log(`${i + 1}. ${choice}`))
    const choice = Number(question(`choice (number): `))
    0 < choice <= choices.length? choices[choice - 1]: get_choicesfield_and_check(choices)
}

export {
    get_user_details,
    get_choicesfield_and_check
}
