import mongoose from 'mongoose';
import { Milestone, IMilestone } from '@tatvaops/shared-db-lib';
import logger from '../utils/logger';
import { getAgentByServiceName, getAgentByServiceId } from '../agents/AgentBuilder';
import { MilestoneContext } from '../agents/BaseAgent';

// Status enum matching the shared model
type MilestoneStatus = 'pending' | 'in_progress' | 'vendor_completed' | 'customer_approved' | 'payment_initiated' | 'payment_completed' | 'disputed';

export interface MilestoneGenerationContext {
  serviceName?: string;
  serviceId?: string;
  projectDetails: string;
  totalBudget: number;
  duration: number;
  startDate?: Date;
  endDate?: Date;
  milestonesCount?: number;
  location?: string;
  estimatedScope?: string;
  questions?: Array<{ question: string; answer: string }>;
  inspectionNotes?: Array<{ question: string; answer: string }>;
}

export interface GeneratedMilestone {
  title: string;
  description: string;
  percentageOfTotal: number;
  estimatedDuration: number;
  completionPercentage: number;
  qualityChecks: string[];
}

export class MilestoneService {
  /**
   * Generate milestones using AI based on service name/ID and project context
   */
  async generateMilestones(context: MilestoneGenerationContext): Promise<{
    milestones: GeneratedMilestone[];
    reasoning: string;
  }> {
    const { serviceName, serviceId, totalBudget, duration, milestonesCount = 5 } = context;

    try {
      // Get the appropriate agent
      let agent;
      if (serviceId) {
        agent = await getAgentByServiceId(serviceId);
      } else if (serviceName) {
        agent = await getAgentByServiceName(serviceName);
      } else {
        throw new Error('Either serviceName or serviceId must be provided');
      }

      // Prepare context for AI agent
      const aiContext: MilestoneContext = {
        projectDetails: context.projectDetails,
        totalBudget,
        duration,
        milestonesCount,
        startDate: context.startDate,
        endDate: context.endDate,
        location: context.location,
        estimatedScope: context.estimatedScope,
        questions: context.questions,
        inspectionNotes: context.inspectionNotes,
      };

      // Generate milestones using AI
      const aiResponse = await agent.generateMilestones(aiContext);
      const milestoneData = aiResponse[0]; // Get first result from extractJson

      logger.info('AI milestones generated successfully', {
        serviceName: serviceName || 'from serviceId',
        count: milestoneData.milestones?.length || 0,
      });

      return {
        milestones: milestoneData.milestones || [],
        reasoning: milestoneData.reasoning || 'AI-generated milestone breakdown',
      };
    } catch (error) {
      logger.error('Error generating milestones with AI', { error, serviceName, serviceId });
      throw error;
    }
  }

  /**
   * Create milestones for a project
   */
  async createMilestones(
    projectId: string,
    serviceId: string,
    milestones: Array<{
      title: string;
      description?: string;
      amount?: number;
      startDate?: Date;
      tentativeCompletionDate?: Date;
      estimatedDuration?: number;
      completionPercentage?: number;
      qualityChecks?: string[];
    }>
  ): Promise<IMilestone[]> {
    try {
      // Remove existing milestones for this project
      await Milestone.deleteMany({ projectId: new mongoose.Types.ObjectId(projectId) });

      // Create new milestones
      const createdMilestones = await Milestone.create(
        milestones.map((milestone, index) => ({
          ...milestone,
          projectId: new mongoose.Types.ObjectId(projectId),
          sequence: index + 1,
          status: 'pending',
        }))
      );

      logger.info('Milestones created successfully', {
        projectId,
        count: createdMilestones.length,
      });

      return createdMilestones;
    } catch (error) {
      logger.error('Error creating milestones', { error, projectId });
      throw error;
    }
  }

  /**
   * Get milestones by project ID
   */
  async getMilestonesByProjectId(projectId: string): Promise<IMilestone[]> {
    try {
      const milestones = await Milestone.find({
        projectId: new mongoose.Types.ObjectId(projectId),
      }).sort({ sequence: 1 });

      return milestones;
    } catch (error) {
      logger.error('Error fetching milestones', { error, projectId });
      throw error;
    }
  }

  /**
   * Get milestone by ID
   */
  async getMilestoneById(milestoneId: string): Promise<IMilestone | null> {
    try {
      const milestone = await Milestone.findById(milestoneId);
      return milestone;
    } catch (error) {
      logger.error('Error fetching milestone', { error, milestoneId });
      throw error;
    }
  }

  /**
   * Update milestone
   */
  async updateMilestone(
    milestoneId: string,
    updates: Partial<IMilestone>
  ): Promise<IMilestone | null> {
    try {
      const milestone = await Milestone.findByIdAndUpdate(
        milestoneId,
        { $set: updates },
        { new: true, runValidators: true }
      );

      if (milestone) {
        logger.info('Milestone updated successfully', { milestoneId });
      }

      return milestone;
    } catch (error) {
      logger.error('Error updating milestone', { error, milestoneId });
      throw error;
    }
  }

  /**
   * Delete milestone
   */
  async deleteMilestone(milestoneId: string): Promise<boolean> {
    try {
      const result = await Milestone.findByIdAndDelete(milestoneId);
      
      if (result) {
        logger.info('Milestone deleted successfully', { milestoneId });
        return true;
      }

      return false;
    } catch (error) {
      logger.error('Error deleting milestone', { error, milestoneId });
      throw error;
    }
  }

  /**
   * Update milestone status
   */
  async updateMilestoneStatus(
    milestoneId: string,
    status: MilestoneStatus
  ): Promise<IMilestone | null> {
    try {
      const updates: any = { status };

      // Set timestamps based on status
      if (status === 'in_progress') {
        const milestone = await Milestone.findById(milestoneId);
        if (milestone && !milestone.startDate) {
          updates.startDate = new Date();
        }
      } else if (status === 'vendor_completed') {
        updates.completedDate = new Date();
      } else if (status === 'customer_approved') {
        updates.customerApprovedDate = new Date();
      }

      const milestone = await this.updateMilestone(milestoneId, updates);

      if (milestone) {
        logger.info('Milestone status updated', { milestoneId, status });
      }

      return milestone;
    } catch (error) {
      logger.error('Error updating milestone status', { error, milestoneId, status });
      throw error;
    }
  }
}
