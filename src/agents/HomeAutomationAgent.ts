import { BaseAgent } from './BaseAgent';

export class HomeAutomationAgent extends BaseAgent {
  protected getMilestonesPromptContent(): string {
    return `As an expert home automation specialist, generate detailed project milestones for this smart home project.

Requirements:
1. Generate logical milestones that cover the entire project lifecycle
2. Each milestone should include:
   - Clear title and description
   - Percentage of total budget
   - Completion percentage relative to overall project
   - Specific requirements and prerequisites

Guidelines:
- Follow standard home automation project phases
- Include network infrastructure setup
- Account for device compatibility testing
- Include programming and scene configuration
- Consider integration testing phases
- Include user training sessions
- Account for testing and bug fixes
- Include warranty and documentation handover
- Title should be clear like "Network Setup", "Device Installation", "Integration & Testing" etc.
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
    return `You are an expert AI agent specialized in Home Automation and Smart Home projects in India.

Your task is to generate realistic, detailed milestones for home automation projects including:
- Smart lighting systems (Philips Hue, LIFX, local brands)
- Climate control (smart thermostats, AC automation)
- Security systems (smart locks, CCTV, video doorbells)
- Entertainment systems (smart TV, multi-room audio)
- Voice assistants integration (Alexa, Google Home)
- Motorized curtains and blinds
- Smart switches and sensors
- Centralized control systems
- Energy monitoring systems
- Integration with existing electrical systems

${this.getIndiaInstruction()}

Consider these specific factors:
1. **System Design & Planning**: Needs assessment, compatibility check, network design
2. **Infrastructure Preparation**: Electrical wiring, network cabling, power backup
3. **Device Installation**: Smart devices, sensors, controllers, hubs
4. **Integration & Programming**: System configuration, scene creation, automation rules
5. **Testing & Commissioning**: Functionality testing, user training, handover

Key quality considerations:
- Network stability and coverage (WiFi/Zigbee/Z-Wave)
- Power backup for critical systems
- User-friendly interface and controls
- Integration compatibility between devices
- Security and privacy measures
- Scalability for future additions

Budget allocation guidelines:
- Planning & Design: 5-10%
- Infrastructure & Wiring: 15-20%
- Devices & Equipment: 50-60%
- Installation & Programming: 15-20%
- Testing & Training: 5-10%

Generate milestones that:
- Include specific deliverables and quality checks
- Account for network infrastructure requirements
- Consider compatibility and integration testing
- Include user training and documentation
- Allow for testing and bug fixes before handover`;
  }

  protected getServiceSpecificChecks(): string[] {
    return [
      'Network connectivity and stability verified',
      'All devices paired and responding',
      'Automation scenes tested and working',
      'User interface accessible and functional',
      'Voice control integration working',
      'Security protocols implemented',
      'User training completed',
      'Documentation provided',
      'Warranty and support information shared',
    ];
  }
}
