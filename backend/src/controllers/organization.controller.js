// External Modules:
import createError from "http-errors";

// Internal Modules:
import GlobalUtils from "../utils/global.utils.js";
import OrganizationService from "../services/organization.service.js";
import OrganizationConst from "./../consts/organization.const.js";
import UserService from "../services/user.service.js";
import CounterService from "../services/counter.service.js";

// Initialize Module
const OrganizationController = {};

OrganizationController.getNextOrgID = async (req, res, next) => {
  try {
    let data = await CounterService.getNextOrganizationId();
    let response = GlobalUtils.fromatResponse(
      { id: data },
      "Single Organization id fetch success!",
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

OrganizationController.createOrganization = async (req, res, next) => {
  try {
    let payload = GlobalUtils.fieldsFromObject(
      req.body,
      OrganizationConst.createFields,
    );

    // Update creator's Bio if supplied
    if (req.body?.creator_description && req.body?._created_by) {
      await UserService.updateOneById(req.body?._created_by, {
        bio: req.body?.creator_description,
      });
    }

    let result = await OrganizationService.createOne({
      ...payload,
    });

    let response = GlobalUtils.fromatResponse(
      result,
      "Organization Create Success!",
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

OrganizationController.getSingleOrganization = async (req, res, next) => {
  try {
    let data = await OrganizationService.findOneById(req.params.id);
    let response = GlobalUtils.fromatResponse(
      data,
      "Single Organization Fetch success!",
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

OrganizationController.allOrganizations = async (req, res, next) => {
  try {
    let result = await OrganizationService.find(req.query);
    let response = GlobalUtils.fromatResponse(
      result?.data,
      "All Organization Fetch success",
      result?.meta,
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

OrganizationController.updateOrganization = async (req, res, next) => {
  try {
    let id = req.params.id;
    let current = await OrganizationService.findOneById(req.params.id);

    let payload = GlobalUtils.fieldsFromObject(
      req.body,
      OrganizationConst.updateFields,
    );

    // Update creator's Bio if supplied
    if (req.body?.creator_description && current?._created_by?._id) {
      await UserService.updateOneById(current?._created_by?._id, {
        bio: req.body?.creator_description,
      });
    }

    let result = await OrganizationService.updateOneById(id, {
      ...current,
      ...payload,
    });

    let response = GlobalUtils.fromatResponse(
      result,
      "Organization Update Success!",
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

OrganizationController.deleteOrganization = async (req, res, next) => {
  try {
    let id = req.params.id;
    let result = OrganizationService.deleteOneById(id);
    let response = GlobalUtils.fromatResponse(
      result,
      "Organization Delete Success",
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

export default OrganizationController;
