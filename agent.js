const agents = []

const sectors = [`Gaza`, `Lebanon`, `Iran`]
const statuses = [`Active without a mission`, `Active on a mission`, `Discovered`, `Retired`]

function get_agent_details_and_create() {
    const agent = {
        name: question(`name: `),
        code_name: question(`code_name: `),
        sector: get_choicesfield_and_check(sectors),
        status: get_choicesfield_and_check(statuses)
    }
    return agent
}
export {
    agents,
    get_agent_details_and_create,
    sectors,
    statuses
}