import { BaseAgent, MilestoneContext } from './BaseAgent';

/**
 * ResidentialConstructionAgent - AI agent for generating milestones for Residential Construction projects
 * Handles turnkey villa, apartment, and home construction with milestone tracking and escrow integration
 */
export class ResidentialConstructionAgent extends BaseAgent {
  protected getMilestonesPromptContent(context: MilestoneContext): string {
    return `You are an expert Residential Construction project manager in India. Generate realistic project milestones for a turnkey residential construction project.

SERVICE: Residential Construction - Turnkey villa, apartment, and home construction

PROJECT DETAILS:
- Total Budget: ₹${context.totalBudget.toLocaleString('en-IN')}
- Project Duration: ${context.duration} days
- Property Type: ${context.propertyType || 'Villa/Apartment/Home'}
- Built-up Area: ${context.area || 'Not specified'}
- Scope: ${context.scope || 'Complete turnkey construction'}
${context.requirements ? `- Requirements: ${context.requirements}` : ''}
${context.floors ? `- Floors: ${context.floors}` : ''}
${context.complexity ? `- Complexity: ${context.complexity}` : ''}

GUIDELINES:
1. Create 6-8 logical milestones covering complete construction lifecycle
2. Include: Foundation, structure, MEP, finishing, landscaping, handover
3. Ensure total duration equals ${context.duration} days
4. Budget distribution should total 100% (use percentageOfTotal between 0.0 and 1.0)
5. Each milestone should have 3-6 quality checks
6. IMPORTANT: This is a turnkey project with escrow integration - milestones must be verifiable

MILESTONE PHASES TO CONSIDER:
- Site Work & Foundation (10-15%): Site preparation, excavation, plinth foundation, PCC
- Superstructure (25-30%): RCC columns, beams, slabs, brick masonry, roof
- MEP & Utilities (15-20%): Plumbing, electrical, HVAC, drainage, water supply
- Finishing Work - Phase 1 (15-20%): Plastering, flooring, doors, windows
- Finishing Work - Phase 2 (15-20%): Painting, fixtures, fittings, kitchen, bathrooms
- Landscaping & Exterior (5-10%): Compound wall, driveway, garden, exterior painting
- Final Inspection & Handover (5-8%): Snagging, cleanup, certification, OC/CC, key handover

INDIAN CONTEXT:
- Use Indian Rupees (₹) for all amounts
- Follow NBC, IS codes, and local building bye-laws
- Include approval milestones (municipal, fire NOC, OC/CC)
- Consider monsoon season impact on construction
- Account for labor availability and material price fluctuations
- Include vastu compliance if requested

ESCROW INTEGRATION REQUIREMENTS:
- Each milestone must have clear completion criteria
- Include third-party verification checkpoints
- Document requirements for fund release
- Quality certification requirements
- Government approval requirements

QUALITY CHECKS PER PHASE:
- Structural engineer certification
- Material quality testing reports
- Work completion photographs
- Municipal/government inspection clearance
- Third-party quality audit
- Occupancy Certificate (OC) for final milestone

Return ONLY valid JSON in this exact format:
{
  "milestones": [
    {
      "title": "Site Work & Foundation",
      "description": "Site preparation, excavation, PCC, and plinth foundation work",
      "percentageOfTotal": 0.12,
      "estimatedDuration": 20,
      "completionPercentage": 12,
      "qualityChecks": ["Soil test report", "Excavation depth verification", "Foundation marking approval", "PCC quality check", "Plinth level verification"]
    }
  ],
  "reasoning": "Brief explanation of milestone structure, escrow considerations, and compliance requirements"
}`;
  }
}
