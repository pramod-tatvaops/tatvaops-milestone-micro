import { BaseAgent } from './BaseAgent';

export class ElectricalAgent extends BaseAgent {
  protected getMilestonesPromptContent(): string {
    return `As an expert electrical contractor, generate detailed project milestones for this electrical project.

Requirements:
1. Generate logical milestones that cover the entire project lifecycle
2. Each milestone should include:
   - Clear title and description
   - Percentage of total budget
   - Completion percentage relative to overall project
   - Specific requirements and prerequisites

Guidelines:
- Follow standard electrical project phases
- Include electrical planning and layout design
- Account for load calculation and safety compliance
- Include wiring and conduit installation
- Consider proper grounding and earthing
- Include switch, outlet, and fixture installation
- Account for circuit testing and safety checks
- Include electrical safety certification
- Include final inspection and documentation
- Title should be clear of what will be done like "Wiring Installation", "Safety Testing" etc.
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
