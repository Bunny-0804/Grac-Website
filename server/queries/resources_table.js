const availableResources = `SELECT resource_id , resource_name FROM resource WHERE resource_status = 'unassigned'`;

const myResources = `SELECT r.resource_id , r.resource_name , tr.task_id , t.task_description
                         FROM task_resources tr 
                         LEFT JOIN resource r ON tr.resource_id = r.resource_id
                         LEFT JOIN task t ON tr.task_id  = t.task_id
                         WHERE tr.member_id = ($1)`;

const retriveResource = `DELETE FROM task_resources WHERE resource_assignment_id = $1`;

const addResource = `INSERT INTO resource (resource_name , resource_status) VALUES ($1 , $2)`;

module.exports = {
    availableResources,
    myResources,
    retriveResource,
    addResource
}