// External Modules:
import { Router } from 'express'

import UserSchema from '../schemas/user.schema.js'
import AuthController from './../controllers/auth.controller.js'
import AuthMiddleware from './../middlewares/auth.middlewares.js'
import ValidateMiddleware from './../middlewares/validate.middleware.js'
import SessionSchema from '../schemas/session.schema.js'

const router = Router()
const { authenticate } = AuthMiddleware
const { validateRequest } = ValidateMiddleware




/**
 * @description Retrive All Logged In user's Sessions
 * @Route [GET]- /api/auth/sessions
 * @Access Private
 * @returns {Array} - All Active Session
 */
router.get(
  '/sessions',
  authenticate,
  validateRequest(SessionSchema.fetchAll),
  AuthController.activeSessions
)

/**
 * @description Deactive Session by ID
 * @Route [PUT]- /api/auth/sessions/:sessionID
 * @Access Private
 * @returns {Object} - Deactivate Session Details
 */
router.put('/sessions/:sessionID', authenticate, AuthController.deactiveSession)

/**
 * @description Create New User
 * @Route [POST]- /api/auth/register
 * @Access Public
 * @returns {Object} - Created User.
 */
router.post(
  '/register',
  validateRequest(UserSchema.create), 
  AuthController.register
)

/**
 * @description User Login
 * @Route [POST]- /api/auth/login
 * @Access Public
 * @returns {Object} - Logged in User.
 */
router.post('/login', validateRequest(UserSchema.login), AuthController.login)

/**
 * @description Logout User
 * @Route [POST]- /api/users/auth/logout
 * @Access Private
 * @returns {Object} - Success/Failed Message
 */
router.get('/logout', authenticate, AuthController.logout)

/**
 * @description Retrive Logged User Information
 * @Route [GET]- /api/auth/profile
 * @Access Public
 * @returns {Object} - Logged in User Data
 */
router.get('/profile', authenticate, AuthController.loggedInInfo)

// Exports
export default router
