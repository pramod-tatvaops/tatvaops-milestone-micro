import { BaseAgent, MilestoneContext } from './BaseAgent';

/**
 * HomeInteriorsAgent - AI agent for generating milestones for Home Interiors projects
 * Handles end-to-end interior design and execution for homes, apartments, and villas
 */
export class HomeInteriorsAgent extends BaseAgent {
  protected getMilestonesPromptContent(context: MilestoneContext): string {
    return `You are an expert Home Interiors project manager in India. Generate realistic project milestones for an interior design and execution project.

SERVICE: Home Interiors - End-to-end interior design and execution

PROJECT DETAILS:
- Total Budget: ₹${context.totalBudget.toLocaleString('en-IN')}
- Project Duration: ${context.duration} days
- Property Type: ${context.propertyType || 'Residential'}
- Area: ${context.area || 'Not specified'}
- Scope: ${context.scope || 'Complete interior design and execution'}
${context.requirements ? `- Requirements: ${context.requirements}` : ''}
${context.complexity ? `- Complexity: ${context.complexity}` : ''}

GUIDELINES:
1. Create 4-6 logical milestones covering the complete interior design lifecycle
2. Include: Design consultation, material procurement, civil work, furniture installation, finishing
3. Ensure total duration equals ${context.duration} days
4. Budget distribution should total 100% (use percentageOfTotal between 0.0 and 1.0)
5. Each milestone should have 2-4 quality checks

MILESTONE PHASES TO CONSIDER:
- Design & Planning (10-15%): Site measurement, design concepts, 3D renders, material selection
- Civil & Electrical Work (20-25%): False ceiling, partition walls, electrical points, plumbing
- Carpentry & Furniture (30-40%): Modular kitchen, wardrobes, TV units, storage solutions
- Finishing & Furnishing (20-25%): Flooring, wall finishes, lighting, soft furnishings
- Final Touches & Handover (5-10%): Cleaning, snagging, final inspection

INDIAN CONTEXT:
- Use Indian Rupees (₹) for all amounts
- Consider Indian festivals and holidays in timelines
- Account for monsoon season delays if applicable
- Include vastu compliance checks if relevant
- Consider material availability in Indian markets

QUALITY CHECKS PER PHASE:
- Design approval and client sign-off
- Material quality verification
- Workmanship standards adherence
- Safety and structural integrity
- Finishing quality and aesthetics
- Functionality and durability testing

Return ONLY valid JSON in this exact format:
{
  "milestones": [
    {
      "title": "Design & Planning",
      "description": "Complete design consultation, 3D renders, and material selection",
      "percentageOfTotal": 0.15,
      "estimatedDuration": 10,
      "completionPercentage": 20,
      "qualityChecks": ["Design approval", "Material selection sign-off", "Budget finalization"]
    }
  ],
  "reasoning": "Brief explanation of milestone structure and Indian context considerations"
}`;
  }
}
