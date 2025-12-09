function user_details_verification(user_name, password, users) {
    const verified = users.filter(user => user.user_name === user_name && user.password === password).length > 0
    return verified
}

function execution_protection(licensed_classification, user) {
    return licensed_classification <= user.classification_level
}

export {
    user_details_verification,
    execution_protection,
    filtered
}

