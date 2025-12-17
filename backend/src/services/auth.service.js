import { compare } from 'bcrypt'
import UserModel from '../models/User.model.js'
import createHttpError from 'http-errors'
import UserConst from '../consts/user.const.js'

// Initialize Module
const AuthService = {}

AuthService.login = async (payload) => {
  try {
    const { email, password } = payload

    let query = { email, active: true }
    let projection = UserConst.userAuthP

    let user = await UserModel.findOne(query, projection).lean()

    let match = await compare(password, user?.password)
    if (!user || !match) throw createHttpError(401, 'Authentication Failed!')

    // REMOVE USER PASS
    delete user?.password

    return user
  } catch (error) {
    throw createHttpError(401, 'Authentication Failed!')
  }
}

AuthService.register = async (payload) => {
  try {
    let newUser = new UserModel(payload)
    let user = await newUser.save()

    let query = { _id: newUser._id }
    let projection = UserConst.userAuthP

    user = await UserModel.findOne(query, projection).lean()

    // REMOVE USER PASS
    delete user?.password

    return user
  } catch (error) {
    throw error
  }
}

export default AuthService
