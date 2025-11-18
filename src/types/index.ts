export interface MilestoneGenerationRequest {
  serviceName: string;
  totalBudget: number;
  duration: number;
  projectDetails?: string;
  area?: string;
  milestonesCount?: number;
}

export interface MilestoneGenerationResponse {
  success: boolean;
  data?: {
    milestones: any[];
    reasoning?: string;
  };
  message?: string;
}

export interface QualityCheck {
  checkName: string;
  description: string;
  criticalityLevel: 'high' | 'medium' | 'low';
}
