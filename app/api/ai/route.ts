import { PROJECTS_DATA } from "@/lib/constants"

interface AIRequest {
  command: string
}

interface AIResponse {
  output: string
  type: "text" | "json" | "error"
}

export async function POST(request: Request) {
  try {
    const { command } = (await request.json()) as AIRequest

    if (!command || typeof command !== "string") {
      return Response.json({ output: "Invalid command format", type: "error" }, { status: 400 })
    }

    const cmd = command.toLowerCase().trim()
    let output = ""

    if (cmd === "help") {
      output = `Available Commands:
  help                 - Show this help message
  about                - Show about information
  skills               - List all technical skills
  projects             - List all projects
  project <name>       - Get details about a specific project
  contact              - Show contact information
  clear                - Clear terminal (client-side)
  whoami               - Display user information`
    } else if (cmd === "about") {
      output = `Bechir Ben Salem
Full-Stack Web Developer
Location: Tunisia
Specialization: MERN Stack (MongoDB, Express, React, Node.js)
Experience: Internship at ARSII (08/2025 - 09/2025)
Education: Higher Institute of Computer Science and Communication Technologies (Expected: June 2026)`
    } else if (cmd === "skills") {
      const skills = [
        "Frontend: React.js, Vite, HTML5, CSS3, JavaScript (ES6+), Bootstrap",
        "Backend: Node.js, Express.js, RESTful APIs",
        "Databases: MongoDB, MySQL, PostgreSQL, SQL",
        "Tools: Git, GitHub, Chrome Extensions",
        "Other: Python, JWT, RBAC, Microservices",
      ]
      output = skills.join("\n")
    } else if (cmd === "projects") {
      output = PROJECTS_DATA.map((p) => `${p.name} - ${p.description}`).join("\n\n")
    } else if (cmd.startsWith("project ")) {
      const projectName = cmd.substring(8).toLowerCase()
      const project = PROJECTS_DATA.find((p) => p.name.toLowerCase().includes(projectName))
      if (project) {
        output = `${project.name}
Description: ${project.description}
Tags: ${project.tags.join(", ")}
GitHub: ${project.github}`
      } else {
        output = `Project "${projectName}" not found. Use 'projects' command to list all.`
      }
    } else if (cmd === "contact") {
      output = `Email: bechirslm004@gmail.com
GitHub: https://github.com/ShadBech
LinkedIn: https://www.linkedin.com/in/bechir-ben-salem-089906275`
    } else if (cmd === "whoami") {
      output = "bechir@portfolio:~"
    } else if (cmd === "echo hello") {
      output = "hello"
    } else if (cmd === "date") {
      output = new Date().toString()
    } else {
      output = `Command not found: ${command}. Type 'help' for available commands.`
    }

    return Response.json({
      output,
      type: output.includes("not found") || output.includes("Invalid") ? "error" : "text",
    } as AIResponse)
  } catch (error) {
    console.error("AI API error:", error)
    return Response.json({ output: "Server error processing command", type: "error" }, { status: 500 })
  }
}
