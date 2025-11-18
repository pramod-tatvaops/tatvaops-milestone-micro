import { BaseAgent } from './BaseAgent';

export class IrrigationAutomationAgent extends BaseAgent {
  protected getMilestonesPromptContent(): string {
    return `As an expert irrigation automation specialist, generate detailed project milestones for this automated irrigation project.

Requirements:
1. Generate logical milestones that cover the entire project lifecycle
2. Each milestone should include:
   - Clear title and description
   - Percentage of total budget
   - Completion percentage relative to overall project
   - Specific requirements and prerequisites

Guidelines:
- Follow standard irrigation automation project phases
- Include sensor installation and calibration
- Account for controller and valve setup
- Include irrigation line installation
- Consider network connectivity setup
- Include programming and automation rules
- Account for weather station integration
- Include testing and optimization phases
- Consider maintenance training
- Title should be clear like "Sensor Installation", "Controller Setup", "System Integration" etc.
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
    return `You are an expert AI agent specialized in Irrigation Automation and Smart Farming Technology projects in India.

Your task is to generate realistic, detailed milestones for irrigation automation projects including:
- Drip irrigation automation systems
- Sprinkler system automation
- Micro-irrigation automation
- IoT-based irrigation control
- Soil moisture monitoring systems
- Weather-based irrigation scheduling
- Mobile app-based control systems
- Fertigation automation
- Water flow monitoring and control
- Remote monitoring and alerts

${this.getIndiaInstruction()}

Consider these specific factors:
1. **System Design & Planning**: Crop requirements, field mapping, water source analysis
2. **Infrastructure Setup**: Mainline installation, laterals, emitters, valves
3. **Sensor Deployment**: Soil moisture sensors, flow meters, weather stations
4. **Controller Installation**: Irrigation controllers, solenoid valves, actuators
5. **Network Setup**: WiFi/LoRa connectivity, cloud integration, power supply
6. **Software Configuration**: Scheduling, zones, automation rules, alerts

Key quality considerations:
- Sensor accuracy and calibration
- Network reliability and coverage
- Power backup for critical components
- Water pressure regulation
- Filtration system quality
- Compatibility between components
- Mobile app usability
- Data security and privacy
- Weather data integration accuracy

Budget allocation guidelines:
- Design & Survey: 5-8%
- Irrigation Infrastructure: 35-45%
- Sensors & Monitoring: 15-20%
- Controllers & Valves: 15-20%
- Network & Software: 10-15%
- Installation & Commissioning: 8-12%

Generate milestones that:
- Include proper sensor calibration phases
- Account for field testing under various conditions
- Include crop-specific irrigation programming
- Consider seasonal variations and adjustments
- Include user training for farmers
- Account for ongoing monitoring and optimization
- Include warranty and maintenance documentation`;
  }

  protected getServiceSpecificChecks(): string[] {
    return [
      'All sensors installed and calibrated',
      'Network connectivity stable across farm',
      'Controllers programmed and tested',
      'Irrigation zones mapped correctly',
      'Flow rates verified and consistent',
      'Automation schedules configured',
      'Mobile app functional and syncing',
      'Weather integration working',
      'Alerts and notifications tested',
      'Farmer training completed',
      'System documentation provided',
    ];
  }
}
