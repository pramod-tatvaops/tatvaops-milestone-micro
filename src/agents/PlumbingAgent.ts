import { BaseAgent } from './BaseAgent';

export class PlumbingAgent extends BaseAgent {
  protected getMilestonesPromptContent(): string {
    return `As an expert plumbing contractor, generate detailed project milestones for this plumbing project.

Requirements:
1. Generate logical milestones that cover the entire project lifecycle
2. Each milestone should include:
   - Clear title and description
   - Percentage of total budget
   - Completion percentage relative to overall project
   - Specific requirements and prerequisites

Guidelines:
- Follow standard plumbing project phases
- Include site assessment and planning
- Account for material procurement
- Include rough plumbing installation
- Consider pressure testing requirements
- Include fixture installation phases
- Account for final testing and certification
- Include warranty and documentation handover
- Title should be clear of what will be done like "Water Line Installation", "Fixture Installation" etc.
- Ensure the sum of all 'estimatedDuration' values across milestones equals the total project duration provided.
- Ensure the no of milestones count is not exceeding no of milestones value provided in the input.

Response should be formatted strictly as JSON with the following structure:
{
  "milestones": [
    {
      "title": "string",
      "description": "string",
      "qualityChecks": ["string"],
      "percentageOfTotal": number (decimal between 0-1),
      "completionPercentage": number (0-100),
      "estimatedDuration": number (in days)
    }
  ],
  "reasoning": "Brief explanation of milestone breakdown"
}`;
  }
}
