import { BaseAgent } from './BaseAgent';
import { PaintingAgent } from './PaintingAgent';
import { PlumbingAgent } from './PlumbingAgent';
import { ElectricalAgent } from './ElectricalAgent';
import { HomeInteriorsAgent } from './HomeInteriorsAgent';
import { ResidentialConstructionAgent } from './ResidentialConstructionAgent';
import { SolarRooftopAgent } from './SolarRooftopAgent';
import { PropertyDevelopmentAgent } from './PropertyDevelopmentAgent';
import { EventManagementAgent } from './EventManagementAgent';
import { HomeAutomationAgent } from './HomeAutomationAgent';
import { CommercialInteriorsAgent } from './CommercialInteriorsAgent';
import { CommercialConstructionAgent } from './CommercialConstructionAgent';
import { FarmInfrastructureAgent } from './FarmInfrastructureAgent';
import { IrrigationAutomationAgent } from './IrrigationAutomationAgent';

/**
 * Get the appropriate AI agent based on service name
 * @param serviceName - Name of the service (e.g., "Painting", "Home Interiors")
 * @returns The agent instance for the service
 */
export async function getAgentByServiceName(serviceName: string): Promise<BaseAgent> {
  // Normalize service name for comparison
  const normalized = serviceName.toLowerCase().trim();
  
  // Determine which agent to return based on the service name
  if (normalized.includes('residential construction') || normalized.includes('turnkey')) {
    return new ResidentialConstructionAgent();
  } else if (normalized.includes('home interior')) {
    return new HomeInteriorsAgent();
  } else if (normalized.includes('painting') || normalized.includes('waterproofing')) {
    return new PaintingAgent();
  } else if (normalized.includes('solar') || normalized.includes('rooftop')) {
    return new SolarRooftopAgent();
  } else if (normalized.includes('home automation') || normalized.includes('smart home')) {
    return new HomeAutomationAgent();
  } else if (normalized.includes('electrical')) {
    return new ElectricalAgent();
  } else if (normalized.includes('plumbing')) {
    return new PlumbingAgent();
  } else if (normalized.includes('event')) {
    return new EventManagementAgent();
  } else if (normalized.includes('commercial interior') || normalized.includes('office interior')) {
    return new CommercialInteriorsAgent();
  } else if (normalized.includes('commercial construction') || normalized.includes('office building')) {
    return new CommercialConstructionAgent();
  } else if (normalized.includes('property development')) {
    return new PropertyDevelopmentAgent();
  } else if (normalized.includes('farm infrastructure') || normalized.includes('farm setup')) {
    return new FarmInfrastructureAgent();
  } else if (normalized.includes('irrigation automation') || normalized.includes('smart irrigation')) {
    return new IrrigationAutomationAgent();
  } else {
    // Return a default agent for unknown services
    console.warn(`No specific agent found for service: ${serviceName}, using Home Interiors agent`);
    return new HomeInteriorsAgent();
  }
}

/**
 * Get the appropriate AI agent based on service ID from database
 * @param serviceId - MongoDB ObjectId of the service
 * @returns The agent instance for the service
 */
export async function getAgentByServiceId(serviceId: string): Promise<BaseAgent> {
  try {
    // Import Service model from shared-db-lib
    const { Service } = await import('@tatvaops/shared-db-lib');
    
    // Fetch the service from database
    const service = await Service.findById(serviceId);

    if (!service) {
      throw new Error(`Service not found for serviceId: ${serviceId}`);
    }

    // Return agent based on service name
    return getAgentByServiceName(service.name);
  } catch (error) {
    console.error('Error fetching service:', error);
    // Fallback to Home Interiors agent
    return new HomeInteriorsAgent();
  }
}
