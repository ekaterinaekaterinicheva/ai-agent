import OpenAI from "openai";
import "dotenv/config";

// --- SET UP THE FOUNDATION FOR INTERACTIVE CLIs ---

// The promise-based version of Node.js's readline module allows you to await user input directly in asynchronous functions (rather than relying on nested callbacks or event listeners).
import readline from "node:readline/promises";

// Import standard input (stdin) and standard output (stdout) from Node’s process module while renaming them:
// stdin as input: Captures input typed by the user in the terminal.
// stdout as output: Sends text back out to the terminal screen.
import { stdin as input, stdout as output } from "node:process";

// --- SET UP THE OPENAI CLIENT ---
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// --- SET UP THE READLINE INTERFACE ---

// Create a readline interface connecting the input and output streams to the terminal.
const rl = readline.createInterface({
  input,
  output,
});

// This array stores our conversation history.
// It acts as temporary memory while the app is running.
const history = [];

// Console log a welcome message and instructions for the user.
console.log("Welcome to your first AI Agent!");
console.log("Type 'exit' anytime to quit.\n");

// Create the while loop.
while (true) {

  // Prompt the user for a question and wait for their input.
  const question = await rl.question("You: "); 

  // If the user types "exit", the loop will break.
  if (question.toLowerCase() === "exit") { 
    console.log("👋 Goodbye!");
    break;
  }

  // Save the user's message to memory.
  history.push({
    role: "user",
    content: question,
  });

  // Call the Responses API to generate a response from the GPT-5 model
  const response = await client.responses.create({
    model: "gpt-5-mini",

    instructions: `
      You are a friendly AI mentor helping beginner developers.
      Keep answers concise.
      Explain technical concepts in simple language.
    `,

    // Instead of sending only the newest question, we send the entire conversation history.
    input: history,
  });

  const answer = response.output_text;

  console.log(`Agent: ${answer}\n`);

  // Save the agent's response.
  history.push({
    role: "assistant",
    content: answer,
  });
}

rl.close(); // Close the readline interface when the loop ends.