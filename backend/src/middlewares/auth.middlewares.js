// External Modules:
import createError from "http-errors";
import AuthUtils from "../utils/auth.utils.js";
import UserService from "../services/user.service.js";
import config from "../config/index.js";
import SessionService from "../services/session.service.js";

const { jwtDecode } = AuthUtils;

// Initialize Module
const AuthMiddleware = {};

AuthMiddleware.authenticate = async (req, res, next) => {
  try {
    const accessToken = req.cookies["accessToken"];
    const refreshToken = req.cookies["refreshToken"];

    if (accessToken) {
      const {
        decoded: { user, session },
      } = jwtDecode(accessToken);
      req.user = user;
      req.session = session;

      // Refresh - Access & Refresh Tokens
      let newAccessToken = AuthUtils.jwtSign(
        { user: user, session: session },
        config.access_token,
      );
      let newRefreshToken = AuthUtils.jwtSign(
        { session: session },
        config.refresh_token,
      );

      res.cookie("accessToken", newAccessToken, {
        maxAge: config.access_token,
        httpOnly: true,
      });
      res.cookie("refreshToken", newRefreshToken, {
        maxAge: config.refresh_token,
        httpOnly: true,
      });

      return next();
    }

    if (!accessToken && refreshToken) {
      const {
        decoded: { session },
      } = jwtDecode(refreshToken);

      const validSession = await SessionService.updateOneById(session?._id, {
        updatedAt: Date.now(),
      });

      if (!validSession) {
        res.cookie("accessToken", "", {
          maxAge: 0,
          httpOnly: true,
        });
        res.cookie("refreshToken", "", {
          maxAge: 0,
          httpOnly: true,
        });
        return next(createError(401, "Authentication Failed"));
      }

      const user = await UserService.findOneById(session?.user);

      let newAccessToken = AuthUtils.jwtSign(
        { user: user, session: validSession },
        config.access_token,
      );
      let newRefreshToken = AuthUtils.jwtSign(
        { session: validSession },
        config.refresh_token,
      );

      res.cookie("accessToken", newAccessToken, {
        maxAge: config.access_token,
        httpOnly: true,
      });
      res.cookie("refreshToken", newRefreshToken, {
        maxAge: config.refresh_token,
        httpOnly: true,
      });

      req.session = validSession;
      req.user = user;
      return next();
    }

    if (!accessToken && !refreshToken) {
      return next(createError(401, "Authentication Failed"));
    }
  } catch (error) {
    return next("Internal Server Error!");
  }
};

/**
 * @desc Authorization Checker Middleware
 * @param {Array<string>} roles
 * @returns next middleware
 */
AuthMiddleware.authorize = (roles) => (req, res, next) => {
  if (roles.some((role) => req?.user?.roles.includes(role))) {
    next();
  } else {
    next(createError(401, `Access Denied! ${roles.join("_")} Only`));
  }
};

/**
 * @desc Single User Authorize Middleware, A single user only can retrive, edit, update his inidividual profile.
 * @param {Object} req
 * @param {Object} res
 * @param {Function} next
 */
AuthMiddleware.authorizeSelf = (req, res, next) => {
  if (req?.user?.roles.includes("admin")) return next();

  const accessId = req.params.id;
  const userId = req.user._id.toString();

  if (accessId === userId) {
    next();
  } else {
    next(createError(401, `Access Denied!`));
  }
};

export default AuthMiddleware;
