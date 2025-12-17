// External Modules:
import createError from 'http-errors'

// Internal Modules:
import GlobalUtils from './../utils/global.utils.js'
import UserService from '../services/user.service.js'
import UserConst from '../consts/user.const.js'


// Initialize Module
const UserController = {}

UserController.getSingleUser = async (req, res, next) => {
  try {
    let data = await UserService.findOneById(req.params.id)
    let response = GlobalUtils.fromatResponse(
      data,
      'Single User Fetch success!'
    )
    res.status(200).json(response)
  } catch (error) {
    next(createError(500, error))
  }
}

UserController.allUsers = async (req, res, next) => {
  try {
    let result = await UserService.find(req.query)
    let response = GlobalUtils.fromatResponse(
      result?.data,
      'All User Fetch success',
      result?.meta
    )
    res.status(200).json(response)
  } catch (error) {
    next(createError(500, error))
  }
}

UserController.updateUser = async (req, res, next) => {
  try {
    let id = req.params.id
    let payload = GlobalUtils.fieldsFromObject(req.body, UserConst.updateFields)

    let result = await UserService.updateOneById(id, payload)
    let response = GlobalUtils.fromatResponse(result, 'User Update Success!')
    res.status(200).json(response)
  } catch (error) {
    next(createError(500, error))
  }
}

UserController.activate = async (req, res, next) => {
  try {
    let id = req.params.id
    const result = await UserService.activate(id)
    let response = GlobalUtils.fromatResponse(result, 'User Activated!')
    res.status(200).json(response)
  } catch (error) {
    next(createError(500, error))
  }
}

UserController.deactivate = async (req, res, next) => {
  try {
    let id = req.params.id
    const result = await UserService.deactivate(id)
    let response = GlobalUtils.fromatResponse(result, 'User Deactivated!')
    res.status(200).json(response)
  } catch (error) {
    next(createError(500, error))
  }
}

UserController.deleteUser = async (req, res, next) => {
  try {
    let id = req.params.id
    let result = UserService.deleteOneById(id)
    let response = GlobalUtils.fromatResponse(result, 'User Delete Success')
    res.status(200).json(response)
  } catch (error) {
    next(createError(500, error))
  }
}

export default UserController
