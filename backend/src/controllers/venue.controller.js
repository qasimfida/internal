// External Modules:
import createError from "http-errors";

// Internal Modules:
import GlobalUtils from "../utils/global.utils.js";
import VenueConst from "../consts/venue.const.js";
import VenueService from "./../services/venue.service.js";

// Initialize Module
const VenueController = {};

VenueController.createVenue = async (req, res, next) => {
  try {
    let payload = GlobalUtils.fieldsFromObject(
      req.body,
      VenueConst.createFields,
    );

    let result = await VenueService.createOne(payload);
    let response = GlobalUtils.fromatResponse(result, "Venue Create Success!");
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

VenueController.getSingleVenue = async (req, res, next) => {
  try {
    let data = await VenueService.findOneById(req.params.id);
    let response = GlobalUtils.fromatResponse(
      data,
      "Single Venue Fetch success!",
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

VenueController.allVenues = async (req, res, next) => {
  try {
    let result = await VenueService.find(req.query);
    let response = GlobalUtils.fromatResponse(
      result?.data,
      "All Venue Fetch success",
      result?.meta,
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

VenueController.updateVenue = async (req, res, next) => {
  try {
    let id = req.params.id;
    let payload = GlobalUtils.fieldsFromObject(
      req.body,
      VenueConst.updateFields,
    );

    let result = await VenueService.updateOneById(id, payload);
    let response = GlobalUtils.fromatResponse(result, "Venue Update Success!");
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

VenueController.deleteVenue = async (req, res, next) => {
  try {
    let id = req.params.id;
    let result = VenueService.deleteOneById(id);
    let response = GlobalUtils.fromatResponse(result, "Venue Delete Success");
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

export default VenueController;
