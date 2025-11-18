import { Router } from 'express';
import { MilestoneController } from '../controllers/MilestoneController';

const router = Router();
const milestoneController = new MilestoneController();

/**
 * @swagger
 * /api/milestones/generate:
 *   post:
 *     tags: [Milestones]
 *     summary: Generate milestones based on service and project context
 *     description: Generate AI-powered milestone suggestions based on service type
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - serviceName
 *               - totalBudget
 *               - duration
 *             properties:
 *               serviceName:
 *                 type: string
 *               projectDetails:
 *                 type: string
 *               totalBudget:
 *                 type: number
 *               duration:
 *                 type: number
 *               milestonesCount:
 *                 type: number
 *     responses:
 *       200:
 *         description: Milestones generated successfully
 *       400:
 *         description: Invalid request
 */
router.post(
  '/generate',
  milestoneController.generateMilestones.bind(milestoneController)
);

/**
 * @swagger
 * /api/milestones/project/{projectId}:
 *   post:
 *     tags: [Milestones]
 *     summary: Create milestones for a project
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - serviceId
 *               - milestones
 *             properties:
 *               serviceId:
 *                 type: string
 *               milestones:
 *                 type: array
 *     responses:
 *       201:
 *         description: Milestones created successfully
 */
router.post(
  '/project/:projectId',
  milestoneController.createMilestones.bind(milestoneController)
);

/**
 * @swagger
 * /api/milestones/project/{projectId}:
 *   get:
 *     tags: [Milestones]
 *     summary: Get milestones by project ID
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Milestones retrieved successfully
 */
router.get(
  '/project/:projectId',
  milestoneController.getMilestonesByProjectId.bind(milestoneController)
);

/**
 * @swagger
 * /api/milestones/{id}:
 *   get:
 *     tags: [Milestones]
 *     summary: Get milestone by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Milestone retrieved successfully
 *       404:
 *         description: Milestone not found
 */
router.get(
  '/:id',
  milestoneController.getMilestoneById.bind(milestoneController)
);

/**
 * @swagger
 * /api/milestones/{id}:
 *   put:
 *     tags: [Milestones]
 *     summary: Update milestone
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Milestone updated successfully
 *       404:
 *         description: Milestone not found
 */
router.put(
  '/:id',
  milestoneController.updateMilestone.bind(milestoneController)
);

/**
 * @swagger
 * /api/milestones/{id}:
 *   delete:
 *     tags: [Milestones]
 *     summary: Delete milestone
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Milestone deleted successfully
 *       404:
 *         description: Milestone not found
 */
router.delete(
  '/:id',
  milestoneController.deleteMilestone.bind(milestoneController)
);

/**
 * @swagger
 * /api/milestones/{id}/status:
 *   patch:
 *     tags: [Milestones]
 *     summary: Update milestone status
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, vendor_completed, customer_approved, payment_initiated, payment_completed, disputed]
 *     responses:
 *       200:
 *         description: Status updated successfully
 *       400:
 *         description: Invalid status
 *       404:
 *         description: Milestone not found
 */
router.patch(
  '/:id/status',
  milestoneController.updateMilestoneStatus.bind(milestoneController)
);

export default router;
