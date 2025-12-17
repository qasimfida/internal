import { object, string } from 'yup'
import GlobalConst from '../consts/global.const.js'
import SessionConst from '../consts/session.const.js'

const { numberExp,objectIdExp } = GlobalConst.regexp

// Initialize Module
const SessionSchema = {}

SessionSchema.fetchAll = object()
  .shape({
    page: string().optional().matches(numberExp, 'Invalid Page'),
    limit: string().optional().matches(numberExp, 'Invalid limit'),
    sortBy: string()
      .optional()
      .oneOf(SessionConst.sortOptions, 'Invalid sortBy value'),
    sortOrder: string()
      .optional()
      .oneOf(['asc', 'desc'], 'Invalid sortOrder value'),
    // Filter Options
    user: string().required('UserID is Required!').matches(objectIdExp, 'Invalid User ID!'),
  })
  .strict()
  .noUnknown()

export default SessionSchema
