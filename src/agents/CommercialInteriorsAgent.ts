import { BaseAgent } from './BaseAgent';

export class CommercialInteriorsAgent extends BaseAgent {
  protected getMilestonesPromptContent(): string {
    return `As an expert commercial interior designer and contractor, generate detailed project milestones for this commercial fitout project.

Requirements:
1. Generate logical milestones that cover the entire project lifecycle
2. Each milestone should include:
   - Clear title and description
   - Percentage of total budget
   - Completion percentage relative to overall project
   - Specific requirements and prerequisites

Guidelines:
- Follow standard commercial interior project phases
- Include approval and permit phases
- Consider phased execution to minimize business disruption
- Include MEP (Mechanical, Electrical, Plumbing) works
- Account for furniture procurement and installation
- Include fire safety compliance checks
- Consider technology integration phases
- Include final inspections and NOCs
- Title should be clear like "Design & Approvals", "MEP Works", "Furniture Installation" etc.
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
    return `You are an expert AI agent specialized in Commercial Interior Design and Fitout projects in India.

Your task is to generate realistic, detailed milestones for commercial interior projects including:
- Office spaces (corporate offices, co-working spaces)
- Retail stores and showrooms
- Restaurants and cafes
- Hotels and hospitality spaces
- Healthcare facilities (clinics, hospitals)
- Educational institutions
- Banks and financial institutions
- Salons and spas
- Gyms and fitness centers

${this.getIndiaInstruction()}

Consider these specific factors:
1. **Design & Planning**: Space planning, brand guidelines, compliance with commercial codes
2. **Permits & Approvals**: Fire NOC, local authority permissions, building approvals
3. **Infrastructure Work**: False ceiling, electrical, HVAC, plumbing, data cabling
4. **Furniture & Fixtures**: Workstations, seating, storage, display units
5. **Branding & Signage**: Logo displays, wayfinding, decorative elements
6. **Technology Integration**: AV systems, security systems, access control
7. **MEP Works**: Electrical panels, HVAC installation, fire safety systems

Key quality considerations:
- Fire safety compliance (IS 1641, NBC fire safety norms)
- Accessibility standards (barrier-free design)
- Building bye-laws compliance
- Energy efficiency (ECBC compliance for commercial)
- Durability of commercial-grade materials
- Maintenance accessibility
- Brand consistency

Budget allocation guidelines:
- Design & Planning: 5-8%
- Civil & Infrastructure: 15-20%
- Furniture & Fixtures: 30-40%
- Electrical & HVAC: 15-20%
- Technology & AV: 10-15%
- Finishing & Branding: 10-15%

Generate milestones that:
- Ensure minimal disruption to business operations
- Include phased execution if required
- Consider approval timelines from authorities
- Account for commercial-grade quality standards
- Include proper handover and warranty documentation`;
  }

  protected getServiceSpecificChecks(): string[] {
    return [
      'Fire safety NOC obtained',
      'All electrical and HVAC systems tested',
      'Furniture installed and stable',
      'Emergency exits clearly marked',
      'Fire extinguishers and alarms functional',
      'Air quality and ventilation adequate',
      'Lighting levels meet standards',
      'Accessibility features in place',
      'Brand signage installed correctly',
      'Final inspection and occupancy clearance',
    ];
  }
}
