import { question } from "readline-sync";
import { agents, get_agent_details_and_create, sectors, statuses } from "./agent.js";
import { execution_protection, choose_filter_by } from "./utils.js";
import { get_choicesfield_and_check } from "./ui.js";


function add_agent(user) {
    const licensed_classification = 1
    execution_protection(licensed_classification, user)
    const agent = get_agent_details_and_create()
    agents.push(agent)
}

function filtered_and_show(user) {
    const licensed_classification = 1
    execution_protection(licensed_classification, user)
    const field = get_choicesfield_and_check([`sector`, `status`])
    if (field === `sector`) {
        var value = get_choicesfield_and_check(sectors)
    }
    else if (field === `status`) {
        var value = get_choicesfield_and_check(statuses)
    }
    const filtered_agents = agents.filter(agent => agent[field] === value)
    filtered_agents.forEach(agent => {console.log(agent);});
}



function search_agent_by_name() {}
function search_agent_by_code_name() {}
function remove_agent() {}
function change_status_of_agent() {}
function change_sector_of_agent() {}
