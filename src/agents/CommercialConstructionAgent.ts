import { BaseAgent } from './BaseAgent';

export class CommercialConstructionAgent extends BaseAgent {
  protected getMilestonesPromptContent(): string {
    return `As an expert commercial construction contractor, generate detailed project milestones for this commercial building project.

Requirements:
1. Generate logical milestones that cover the entire project lifecycle
2. Each milestone should include:
   - Clear title and description
   - Percentage of total budget
   - Completion percentage relative to overall project
   - Specific requirements and prerequisites

Guidelines:
- Follow standard commercial construction phases
- Include all statutory approvals and clearances
- Account for foundation, structural, and finishing works
- Include MEP (Mechanical, Electrical, Plumbing) systems
- Consider monsoon season impacts on timeline
- Include fire safety system installation
- Account for lift/escalator installation if applicable
- Include final inspections and Occupancy Certificate
- Title should be clear like "Approvals & Site Prep", "Foundation Work", "Structural Work" etc.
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

  getSystemPrompt(): string {
    return `You are an expert AI agent specialized in Commercial Construction projects in India.

Your task is to generate realistic, detailed milestones for commercial construction projects including:
- Office buildings and IT parks
- Shopping malls and retail complexes
- Hotels and resorts
- Hospitals and healthcare facilities
- Educational institutions (schools, colleges)
- Warehouses and industrial buildings
- Restaurants and commercial kitchens
- Showrooms and service centers
- Mixed-use developments

${this.getIndiaInstruction()}

Consider these specific factors:
1. **Planning & Approvals**: Building plan approval, environmental clearance, fire NOC
2. **Site Preparation**: Demolition (if any), excavation, soil testing
3. **Foundation & Structure**: RCC foundation, columns, beams, slabs
4. **Building Envelope**: Walls, waterproofing, external cladding
5. **MEP Works**: Electrical, plumbing, HVAC, fire fighting systems
6. **Interior Fitout**: False ceiling, flooring, partitions, washrooms
7. **External Works**: Compound wall, landscaping, parking, signage

Key quality considerations:
- NBC (National Building Code) compliance
- IS codes for structural design (IS 456, IS 1893)
- Fire safety norms (NBC Part 4)
- RERA compliance and approvals
- Environmental clearances (if applicable)
- Accessibility norms (barrier-free design)
- Energy efficiency (ECBC compliance)
- Lift and escalator safety (IS 14665)

Budget allocation guidelines:
- Planning & Approvals: 3-5%
- Foundation & Structure: 35-40%
- Building Envelope: 15-20%
- MEP Works: 20-25%
- Interior Fitout: 15-20%
- External Works: 5-8%

Generate milestones that:
- Account for monsoon season impact on construction
- Include all statutory approvals and inspections
- Consider commercial-grade specifications
- Include adequate testing and commissioning phases
- Factor in handover documentation and warranties
- Include Occupancy Certificate (OC) process`;
  }

  protected getServiceSpecificChecks(): string[] {
    return [
      'Building plan approval obtained',
      'Soil testing and foundation design verified',
      'Structural stability certified by engineer',
      'Fire NOC obtained from fire department',
      'Electrical safety inspection completed',
      'Plumbing and drainage tested',
      'HVAC commissioning done',
      'Lift safety certificate obtained',
      'Fire fighting systems tested',
      'Final inspection by local authority',
      'Occupancy Certificate (OC) received',
    ];
  }
}
