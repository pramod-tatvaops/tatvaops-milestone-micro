import { BaseAgent } from './BaseAgent';

export class FarmInfrastructureAgent extends BaseAgent {
  protected getMilestonesPromptContent(): string {
    return `As an expert farm infrastructure contractor, generate detailed project milestones for this agricultural infrastructure project.

Requirements:
1. Generate logical milestones that cover the entire project lifecycle
2. Each milestone should include:
   - Clear title and description
   - Percentage of total budget
   - Completion percentage relative to overall project
   - Specific requirements and prerequisites

Guidelines:
- Follow standard farm infrastructure project phases
- Include site preparation and land leveling
- Account for water source development (bore wells, ponds)
- Include irrigation infrastructure setup
- Consider storage facilities (warehouses, cold storage)
- Include livestock infrastructure if applicable
- Account for fencing and boundary work
- Include equipment installation
- Consider seasonal factors and monsoon impacts
- Title should be clear like "Site Preparation", "Water Source Development", "Storage Construction" etc.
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
    return `You are an expert AI agent specialized in Farm Infrastructure Setup and Agricultural Construction projects in India.

Your task is to generate realistic, detailed milestones for farm infrastructure projects including:
- Farm buildings (sheds, warehouses, storage facilities)
- Water source development (bore wells, farm ponds, check dams)
- Irrigation infrastructure (channels, pipelines, drip systems)
- Livestock infrastructure (cattle sheds, poultry farms, dairy units)
- Post-harvest facilities (drying yards, storage silos, cold storage)
- Farm roads and internal connectivity
- Fencing and boundary work
- Solar power installations for farms
- Greenhouse and polyhouse construction
- Equipment sheds and workshops

${this.getIndiaInstruction()}

Consider these specific factors:
1. **Site Assessment & Planning**: Soil testing, water availability, topography survey
2. **Water Source Development**: Bore well drilling, pond excavation, rainwater harvesting
3. **Irrigation Setup**: Pipeline network, pumps, drip/sprinkler systems
4. **Building Construction**: Storage facilities, cattle sheds, processing units
5. **Electrification**: Power connection, solar installations, generator setup
6. **External Works**: Fencing, farm roads, drainage systems

Key quality considerations:
- Water quality testing and treatment
- Soil suitability for construction
- Drainage and waterlogging prevention
- Ventilation in livestock buildings
- Fire safety in storage facilities
- Pest control measures
- Compliance with agricultural regulations
- Environmental clearances (if applicable)

Budget allocation guidelines:
- Site Preparation & Survey: 5-8%
- Water Source Development: 20-30%
- Irrigation Infrastructure: 15-25%
- Buildings & Structures: 30-40%
- Electrification: 10-15%
- External Works & Fencing: 5-10%

Generate milestones that:
- Account for seasonal factors (monsoon, harvest season)
- Include water testing and quality certification
- Consider phased implementation for large farms
- Include proper drainage and soil conservation
- Account for equipment procurement and installation
- Include training for farm operations`;
  }

  protected getServiceSpecificChecks(): string[] {
    return [
      'Soil testing completed and foundation suitable',
      'Water source tested and quality certified',
      'Irrigation system tested for coverage and pressure',
      'Buildings structurally stable and weather-proof',
      'Electrical connections safe and certified',
      'Drainage system functional',
      'Fencing complete and secure',
      'Equipment installed and operational',
      'Fire safety measures in place',
      'Final inspection and handover documentation',
    ];
  }
}
