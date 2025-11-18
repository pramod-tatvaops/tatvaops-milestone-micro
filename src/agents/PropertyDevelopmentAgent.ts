import { BaseAgent, MilestoneContext } from './BaseAgent';

/**
 * PropertyDevelopmentAgent - AI agent for generating milestones for Property Development projects
 * Handles vendor and milestone management for builders and real estate firms
 */
export class PropertyDevelopmentAgent extends BaseAgent {
  protected getMilestonesPromptContent(context: MilestoneContext): string {
    return `You are an expert Property Development project manager in India. Generate realistic project milestones for a property development and vendor management project.

SERVICE: Property Development - Vendor and milestone management for builders and real estate firms

PROJECT DETAILS:
- Total Budget: ₹${context.totalBudget.toLocaleString('en-IN')}
- Project Duration: ${context.duration} days
- Development Type: ${context.developmentType || 'Residential/Commercial/Mixed-use'}
- Project Scale: ${context.scale || 'Not specified'}
- Scope: ${context.scope || 'Complete property development management'}
${context.requirements ? `- Requirements: ${context.requirements}` : ''}
${context.units ? `- Units: ${context.units}` : ''}

GUIDELINES:
1. Create 6-9 logical milestones covering complete property development lifecycle
2. Include: Planning, approvals, construction, marketing, sales, handover
3. Ensure total duration equals ${context.duration} days
4. Budget distribution should total 100% (use percentageOfTotal between 0.0 and 1.0)
5. Each milestone should have 4-6 quality checks
6. Focus on vendor coordination and payment milestone tracking

MILESTONE PHASES TO CONSIDER:
- Planning & Feasibility (5-8%): Market research, land acquisition, feasibility study, master planning
- Approvals & Documentation (8-12%): Land title clearance, building plan approval, environmental clearances, RERA registration
- Site Development (12-18%): Site preparation, infrastructure, utilities, boundary walls
- Construction - Phase 1 (20-25%): Foundation, structure, vendor coordination for civil work
- Construction - Phase 2 (20-25%): MEP, finishing, vendor coordination for specialized work
- Marketing & Pre-sales (5-10%): Marketing setup, sample flat, sales launch, customer booking
- Completion & Handover (15-20%): OC/CC, snagging, unit handover, RERA compliance
- Post-handover Support (3-5%): Warranty management, defect rectification, society formation

INDIAN CONTEXT:
- Use Indian Rupees (₹) for all amounts
- Follow RERA (Real Estate Regulatory Authority) compliance
- Include mandatory escrow account management
- Consider state-specific real estate regulations
- Account for stamp duty and registration requirements
- Include environmental clearances (if required)

VENDOR MANAGEMENT FOCUS:
- Multiple vendor coordination checkpoints
- Payment milestone verification systems
- Quality control across vendors
- Timeline adherence tracking
- Escalation management processes

QUALITY CHECKS PER PHASE:
- Vendor agreement documentation
- Payment milestone verification
- Quality audit reports
- Compliance with approved plans
- RERA quarterly reporting
- Customer satisfaction metrics
- Government inspection clearances
- Escrow account reconciliation

Return ONLY valid JSON in this exact format:
{
  "milestones": [
    {
      "title": "Planning & Feasibility",
      "description": "Market research, land acquisition, feasibility study, and master planning",
      "percentageOfTotal": 0.07,
      "estimatedDuration": 30,
      "completionPercentage": 8,
      "qualityChecks": ["Market feasibility report", "Land title clearance", "Master plan approval", "Financial viability study", "Vendor shortlisting completed"]
    }
  ],
  "reasoning": "Brief explanation of milestone structure, RERA compliance, and vendor management approach"
}`;
  }
}
