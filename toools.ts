export const tools = [{
    type : "function",
    name: "get_current_time",
    description: "Get the current date and time",
    parameters: {
        type: "object",
        properties: {
            date: {
                type: "string",
                description: "The current date"
            },
            time: {
                type: "string",
                description: "The current time"
            }
        },
        required: ["date", "time"],
        additionalProperties: false
    },
    strict: true
}];

export const toolHandlers = {
    get_current_time : async () =>{
        return {
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString(),
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        };
    }
}