import { PROJECTS_DATA, SKILLS_DATA } from "@/lib/constants"

interface SearchResult {
  id: string
  title: string
  description: string
  type: "project" | "skill" | "action"
  icon: string
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")?.toLowerCase() || ""

  if (!query.trim()) {
    return Response.json([])
  }

  const results: SearchResult[] = []

  // Search projects
  PROJECTS_DATA.forEach((project) => {
    if (
      project.name.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tags.some((tag) => tag.toLowerCase().includes(query))
    ) {
      results.push({
        id: project.id,
        title: project.name,
        description: project.description,
        type: "project",
        icon: "📁",
      })
    }
  })

  // Search skills
  Object.entries(SKILLS_DATA).forEach(([category, skills]) => {
    skills.forEach((skill) => {
      if (skill.name.toLowerCase().includes(query)) {
        results.push({
          id: skill.name,
          title: skill.name,
          description: `Technical skill - ${category}`,
          type: "skill",
          icon: skill.icon,
        })
      }
    })
  })

  // Search actions
  const actions: SearchResult[] = [
    {
      id: "resume-download",
      title: "Download Resume",
      description: "Download your CV as PDF",
      type: "action",
      icon: "📄",
    },
    {
      id: "github",
      title: "Visit GitHub",
      description: "Open GitHub profile",
      type: "action",
      icon: "🐙",
    },
    {
      id: "linkedin",
      title: "Visit LinkedIn",
      description: "Open LinkedIn profile",
      type: "action",
      icon: "💼",
    },
  ]

  actions.forEach((action) => {
    if (action.title.toLowerCase().includes(query) || action.description.toLowerCase().includes(query)) {
      results.push(action)
    }
  })

  return Response.json(results)
}
