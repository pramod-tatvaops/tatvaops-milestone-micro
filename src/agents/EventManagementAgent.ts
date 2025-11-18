import { BaseAgent, MilestoneContext } from './BaseAgent';

/**
 * EventManagementAgent - AI agent for generating milestones for Event Management projects
 * Handles vendor coordination and payment milestone tracking for events
 */
export class EventManagementAgent extends BaseAgent {
  protected getMilestonesPromptContent(context: MilestoneContext): string {
    return `You are an expert Event Management project manager in India. Generate realistic project milestones for an event management and vendor coordination project.

SERVICE: Event Management - Vendor coordination and payment milestone tracking

PROJECT DETAILS:
- Total Budget: ₹${context.totalBudget.toLocaleString('en-IN')}
- Project Duration: ${context.duration} days
- Event Type: ${context.eventType || 'Corporate/Wedding/Concert/Exhibition'}
- Expected Attendees: ${context.attendees || 'Not specified'}
- Scope: ${context.scope || 'Complete event management'}
${context.requirements ? `- Requirements: ${context.requirements}` : ''}
${context.venue ? `- Venue: ${context.venue}` : ''}

GUIDELINES:
1. Create 5-7 logical milestones covering complete event management lifecycle
2. Include: Planning, vendor booking, pre-event setup, event execution, post-event
3. Ensure total duration equals ${context.duration} days
4. Budget distribution should total 100% (use percentageOfTotal between 0.0 and 1.0)
5. Each milestone should have 3-5 quality checks
6. Focus on vendor coordination and payment tracking

MILESTONE PHASES TO CONSIDER:
- Event Planning & Conceptualization (10-15%): Event design, theme selection, budget planning, timeline creation
- Vendor Booking & Contracts (15-20%): Venue booking, caterer, decorator, entertainment, photographer, transport
- Pre-Event Preparation (20-25%): Invitation design, guest list, rehearsals, vendor coordination, permits
- Setup & Installation (15-20%): Venue decoration, stage setup, sound/lighting, seating arrangement, signage
- Event Execution (25-30%): Event day coordination, vendor management, guest management, troubleshooting
- Post-Event & Closure (10-15%): Dismantling, final payments, feedback collection, documentation, vendor settlement

EVENT-SPECIFIC CONSIDERATIONS:
For Corporate Events:
- AV equipment, stage setup, branding, registration desk, tech support

For Weddings:
- Mandap, catering, mehendi/sangeet setup, photography, guest accommodation

For Concerts/Shows:
- Stage, sound system, lighting, security, ticketing, artist management

For Exhibitions:
- Stalls, signage, lighting, registration, networking areas

INDIAN CONTEXT:
- Use Indian Rupees (₹) for all amounts
- Consider local permits and police permission
- Account for regional customs and traditions
- Include GST in vendor payments
- Consider festival season pricing
- Include backup plans for weather (monsoon/summer)

VENDOR MANAGEMENT FOCUS:
- Multiple vendor coordination
- Payment milestone tracking
- Contract management
- Quality assurance checkpoints
- Escalation protocols
- Final settlement process

QUALITY CHECKS PER PHASE:
- Vendor agreement signed
- Advance payment confirmation
- Site visit and approval
- Setup quality inspection
- Guest experience feedback
- Vendor performance review
- Final settlement reconciliation
- Post-event documentation

Return ONLY valid JSON in this exact format:
{
  "milestones": [
    {
      "title": "Event Planning & Conceptualization",
      "description": "Event design, theme selection, budget planning, and timeline creation",
      "percentageOfTotal": 0.12,
      "estimatedDuration": 10,
      "completionPercentage": 15,
      "qualityChecks": ["Event concept approval", "Budget finalization", "Timeline sign-off", "Vendor shortlisting completed"]
    }
  ],
  "reasoning": "Brief explanation of milestone structure and vendor coordination approach"
}`;
  }
}
