import { Request, Response, NextFunction } from 'express';

export const validateMilestoneGeneration = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { serviceName, totalBudget, duration, milestonesCount } = req.body;

  if (!serviceName || typeof serviceName !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'serviceName is required and must be a string',
    });
  }

  if (!totalBudget || typeof totalBudget !== 'number' || totalBudget <= 0) {
    return res.status(400).json({
      success: false,
      message: 'totalBudget is required and must be a positive number',
    });
  }

  if (!duration || typeof duration !== 'number' || duration <= 0) {
    return res.status(400).json({
      success: false,
      message: 'duration is required and must be a positive number',
    });
  }

  if (milestonesCount && (typeof milestonesCount !== 'number' || milestonesCount <= 0)) {
    return res.status(400).json({
      success: false,
      message: 'milestonesCount must be a positive number',
    });
  }

  return next();
};
