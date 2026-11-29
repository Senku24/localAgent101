import openai from "openai"
import dotenv from "dotenv"
dotenv.config();

const openaiKey = process.env.OPENAI_API_KEY;
if(!openaiKey) {
  throw new Error("OPENAI_API_KEY is not defined");
}
const model = process.env.MODEL;
if(!model) {
  throw new Error("MODEL is not defined");
}
const instruction= "you are a helpful assistant, that give very concise responses";
const prompt= "hi";
const client = new openai({
  apiKey: openaiKey
});

const response = await client.responses.create({
    model: model,
    instructions: instruction,
    input: prompt,
    store: false,
    reasoning: {effort : "minimal"},
    // tools: []
})
// console.log(response)
console.log(response.output_text);
