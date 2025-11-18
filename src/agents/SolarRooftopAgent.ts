import { BaseAgent, MilestoneContext } from './BaseAgent';

/**
 * SolarRooftopAgent - AI agent for generating milestones for Solar Rooftop Installation projects
 * Handles rooftop solar installations for homes, offices, and industries
 */
export class SolarRooftopAgent extends BaseAgent {
  protected getMilestonesPromptContent(context: MilestoneContext): string {
    return `You are an expert Solar Rooftop Installation project manager in India. Generate realistic project milestones for a solar rooftop installation project.

SERVICE: Solar Rooftop Installation - Rooftop solar installations

PROJECT DETAILS:
- Total Budget: ₹${context.totalBudget.toLocaleString('en-IN')}
- Project Duration: ${context.duration} days
- Installation Type: ${context.installationType || 'Residential/Commercial/Industrial'}
- System Capacity: ${context.capacity || 'Not specified'}
- Scope: ${context.scope || 'Complete solar rooftop installation'}
${context.requirements ? `- Requirements: ${context.requirements}` : ''}
${context.gridType ? `- Grid Type: ${context.gridType}` : ''}

GUIDELINES:
1. Create 4-6 logical milestones covering complete solar installation lifecycle
2. Include: Site survey, design, procurement, installation, testing, grid connection
3. Ensure total duration equals ${context.duration} days
4. Budget distribution should total 100% (use percentageOfTotal between 0.0 and 1.0)
5. Each milestone should have 3-5 quality checks

MILESTONE PHASES TO CONSIDER:
- Site Assessment & Design (8-12%): Site survey, shadow analysis, structural assessment, system design
- Approvals & Procurement (5-10%): DISCOM application, net metering approval, equipment procurement
- Civil & Structural Work (15-20%): Roof waterproofing, module mounting structure, earthing
- Electrical Installation (30-40%): Solar panel installation, inverter setup, wiring, DC/AC cabling
- Testing & Commissioning (10-15%): System testing, performance verification, safety checks
- Grid Connection & Handover (10-15%): Net meter installation, DISCOM inspection, system documentation

INDIAN CONTEXT:
- Use Indian Rupees (₹) for all amounts
- Follow CEA (Central Electricity Authority) guidelines
- Include DISCOM (Distribution Company) approval processes
- Consider MNRE (Ministry of New and Renewable Energy) subsidy procedures
- Account for state-specific solar policies
- Include net metering application and approval

QUALITY CHECKS PER PHASE:
- Structural stability assessment
- Module quality certification (IEC standards)
- Inverter efficiency testing
- Earthing and lightning protection verification
- Insulation resistance testing
- Grid synchronization testing
- DISCOM inspection clearance
- Performance ratio verification

Return ONLY valid JSON in this exact format:
{
  "milestones": [
    {
      "title": "Site Assessment & Design",
      "description": "Site survey, shadow analysis, structural assessment, and system design",
      "percentageOfTotal": 0.10,
      "estimatedDuration": 7,
      "completionPercentage": 15,
      "qualityChecks": ["Site survey report", "Shadow analysis", "Structural stability certificate", "System design approval"]
    }
  ],
  "reasoning": "Brief explanation of milestone structure and regulatory compliance requirements"
}`;
  }
}
