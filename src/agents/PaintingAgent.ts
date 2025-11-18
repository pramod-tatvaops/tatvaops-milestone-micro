import { BaseAgent } from './BaseAgent';

export class PaintingAgent extends BaseAgent {
  protected getMilestonesPromptContent(): string {
    return `As an expert painting contractor, generate detailed project milestones for this painting project.

Requirements:
1. Generate logical milestones that cover the entire project lifecycle
2. Each milestone should include:
   - Clear title and description
   - Percentage of total budget
   - Completion percentage relative to overall project
   - Specific requirements and prerequisites

Guidelines:
- Follow standard painting project phases
- Consider weather conditions and drying times
- Include surface preparation phases
- Account for multiple coats where needed
- Include inspection points
- Consider material logistics
- Include final cleanup and touch-ups
- Incorporate insights from inspection notes
- Adjust timelines based on inspection findings
- Title should be clear of what will be done like "Room Painting", "Final touchup" etc.
- Ensure the sum of all 'estimatedDuration' values across milestones equals the total project duration provided.
- Ensure start date and end date for overall project is strictly maintained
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
