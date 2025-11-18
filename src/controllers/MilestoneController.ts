import { Request, Response } from 'express';
import { MilestoneService, MilestoneGenerationContext } from '../services/MilestoneService';
import logger from '../utils/logger';

// Valid milestone statuses from shared model
const VALID_STATUSES = ['pending', 'in_progress', 'vendor_completed', 'customer_approved', 'payment_initiated', 'payment_completed', 'disputed'] as const;
type MilestoneStatus = typeof VALID_STATUSES[number];

export class MilestoneController {
  private milestoneService: MilestoneService;

  constructor() {
    this.milestoneService = new MilestoneService();
  }

  /**
   * Generate milestones based on service name and project context
   * POST /api/milestones/generate
   */
  async generateMilestones(req: Request, res: Response): Promise<void> {
    try {
      const context: MilestoneGenerationContext = req.body;

      if (!context.totalBudget || !context.duration) {
        res.status(400).json({
          success: false,
          message: 'Missing required fields: totalBudget, duration',
        });
        return;
      }

      if (!context.serviceName && !context.serviceId) {
        res.status(400).json({
          success: false,
          message: 'Either serviceName or serviceId is required',
        });
        return;
      }

      const { milestones, reasoning } = await this.milestoneService.generateMilestones(context);

      // Calculate start and end dates for each milestone
      const startDate = context.startDate ? new Date(context.startDate) : new Date();
      const proposedMilestones = milestones.map((milestone, index) => {
        const previousDuration = milestones
          .slice(0, index)
          .reduce((sum, m) => sum + m.estimatedDuration, 0);

        return {
          sequence: index + 1,
          title: milestone.title,
          description: milestone.description,
          amount: context.totalBudget * milestone.percentageOfTotal,
          startDate: new Date(
            startDate.getTime() + previousDuration * 24 * 60 * 60 * 1000
          ),
          tentativeCompletionDate: new Date(
            startDate.getTime() +
            (previousDuration + milestone.estimatedDuration) * 24 * 60 * 60 * 1000
          ),
          estimatedDuration: milestone.estimatedDuration,
          completionPercentage: milestone.completionPercentage,
          qualityChecks: milestone.qualityChecks,
        };
      });

      res.json({
        success: true,
        data: proposedMilestones,
        message: 'AI-generated milestones retrieved successfully',
        reasoning,
      });
    } catch (error) {
      logger.error('Error generating milestones', { error });
      res.status(500).json({
        success: false,
        message: 'An error occurred while generating milestones',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  /**
   * Create milestones for a project
   * POST /api/milestones/project/:projectId
   */
  async createMilestones(req: Request, res: Response): Promise<void> {
    try {
      const { projectId } = req.params;
      const { serviceId, milestones } = req.body;

      if (!Array.isArray(milestones) || milestones.length === 0) {
        res.status(400).json({
          success: false,
          message: 'Milestones must be a non-empty array',
        });
        return;
      }

      if (!serviceId) {
        res.status(400).json({
          success: false,
          message: 'Service ID is required',
        });
        return;
      }

      const createdMilestones = await this.milestoneService.createMilestones(
        projectId,
        serviceId,
        milestones
      );

      res.status(201).json({
        success: true,
        data: createdMilestones,
        message: `Successfully created ${createdMilestones.length} milestones`,
      });
    } catch (error) {
      logger.error('Error creating milestones', { error });
      res.status(500).json({
        success: false,
        message: 'An error occurred while creating milestones',
      });
    }
  }

  /**
   * Get milestones by project ID
   * GET /api/milestones/project/:projectId
   */
  async getMilestonesByProjectId(req: Request, res: Response): Promise<void> {
    try {
      const { projectId } = req.params;

      const milestones = await this.milestoneService.getMilestonesByProjectId(projectId);

      res.json({
        success: true,
        data: milestones,
        message: 'Milestones retrieved successfully',
      });
    } catch (error) {
      logger.error('Error fetching milestones', { error });
      res.status(500).json({
        success: false,
        message: 'An error occurred while fetching milestones',
      });
    }
  }

  /**
   * Get milestone by ID
   * GET /api/milestones/:id
   */
  async getMilestoneById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const milestone = await this.milestoneService.getMilestoneById(id);

      if (!milestone) {
        res.status(404).json({
          success: false,
          message: 'Milestone not found',
        });
        return;
      }

      res.json({
        success: true,
        data: milestone,
        message: 'Milestone retrieved successfully',
      });
    } catch (error) {
      logger.error('Error fetching milestone', { error });
      res.status(500).json({
        success: false,
        message: 'An error occurred while fetching milestone',
      });
    }
  }

  /**
   * Update milestone
   * PUT /api/milestones/:id
   */
  async updateMilestone(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updates = req.body;

      const milestone = await this.milestoneService.updateMilestone(id, updates);

      if (!milestone) {
        res.status(404).json({
          success: false,
          message: 'Milestone not found',
        });
        return;
      }

      res.json({
        success: true,
        data: milestone,
        message: 'Milestone updated successfully',
      });
    } catch (error) {
      logger.error('Error updating milestone', { error });
      res.status(500).json({
        success: false,
        message: 'An error occurred while updating milestone',
      });
    }
  }

  /**
   * Delete milestone
   * DELETE /api/milestones/:id
   */
  async deleteMilestone(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const deleted = await this.milestoneService.deleteMilestone(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Milestone not found',
        });
        return;
      }

      res.json({
        success: true,
        message: 'Milestone deleted successfully',
      });
    } catch (error) {
      logger.error('Error deleting milestone', { error });
      res.status(500).json({
        success: false,
        message: 'An error occurred while deleting milestone',
      });
    }
  }

  /**
   * Update milestone status
   * PATCH /api/milestones/:id/status
   */
  async updateMilestoneStatus(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!VALID_STATUSES.includes(status)) {
        res.status(400).json({
          success: false,
          message: 'Invalid status value',
          validStatuses: VALID_STATUSES,
        });
        return;
      }

      const milestone = await this.milestoneService.updateMilestoneStatus(id, status);

      if (!milestone) {
        res.status(404).json({
          success: false,
          message: 'Milestone not found',
        });
        return;
      }

      res.json({
        success: true,
        data: milestone,
        message: 'Milestone status updated successfully',
      });
    } catch (error) {
      logger.error('Error updating milestone status', { error });
      res.status(500).json({
        success: false,
        message: 'An error occurred while updating milestone status',
      });
    }
  }
}
