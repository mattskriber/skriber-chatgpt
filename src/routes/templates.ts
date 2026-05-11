import { Router, Request, Response } from 'express'

export const templatesRouter = Router()

templatesRouter.get('/', async (_req: Request, res: Response): Promise<void> => {
  // TODO: Fetch from Skriber backend based on user's templates
  // For MVP, return the standard templates
  res.json({
    templates: [
      {
        id: 1,
        name: 'SOAP Note',
        description: 'Standard Subjective-Objective-Assessment-Plan format',
        sections: [
          { title: 'Subjective', index: 1 },
          { title: 'Objective', index: 2 },
          { title: 'Assessment & Plan', index: 3 },
          { title: 'Visit Summary', index: 4 }
        ]
      },
      {
        id: 2,
        name: 'H&P Note',
        description: 'History and Physical examination note',
        sections: [
          { title: 'Chief Complaint', index: 1 },
          { title: 'HPI', index: 2 },
          { title: 'ROS', index: 3 },
          { title: 'Physical Exam', index: 4 },
          { title: 'Assessment & Plan', index: 5 }
        ]
      },
      {
        id: 3,
        name: 'Progress Note',
        description: 'Brief progress note for follow-up visits',
        sections: [
          { title: 'Subjective', index: 1 },
          { title: 'Objective', index: 2 },
          { title: 'Assessment & Plan', index: 3 }
        ]
      }
    ]
  })
})
