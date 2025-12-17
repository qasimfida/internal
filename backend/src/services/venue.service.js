import GlobalUtils from "../utils/global.utils.js";
import MongooseUtils from "../utils/mongoose.utils.js";
import VenueModel from "./../models/Venue.model.js";
import VenueConst from "./../consts/venue.const.js";

// Initialize Module
const VenueService = {};

VenueService.createOne = async (payload) => {
  try {
    const newData = new VenueModel(payload);
    const result = await newData.save();
    return result;
  } catch (error) {
    throw error;
  }
};

VenueService.findOneById = async (id) => {
  try {
    let query = { _id: id };
    let user = await VenueModel.findById(query, VenueConst.venueP).lean();
    return user;
  } catch (error) {
    throw error;
  }
};

VenueService.find = async (reqQuery) => {
  const { page, limit, skip, sortBy, sortOrder } =
    GlobalUtils.calculatePagination(reqQuery);

  const query = MongooseUtils.searchCondition(
    reqQuery,
    VenueConst.searchOptions,
    VenueConst.filterOptions,
  );
  const sort = { [sortBy]: sortOrder };
  try {
    const users = await VenueModel.find(query, VenueConst.venueP)
      .sort(sort)
      .skip(skip)
      .limit(limit);
    const total = await VenueModel.countDocuments(query);
    return { data: users, meta: { page, limit, total } };
  } catch (error) {
    throw error;
  }
};

VenueService.updateOneById = async (id, payload) => {
  try {
    let query = { _id: id };
    let options = { new: true, select: VenueConst.venueP };
    const result = await VenueModel.findOneAndUpdate(query, payload, options);
    return result;
  } catch (error) {
    throw error;
  }
};

VenueService.deleteOneById = async (id) => {
  try {
    let query = { _id: id };
    let result = await VenueModel.findOneAndDelete(query);
    return result;
  } catch (error) {
    throw error;
  }
};

export default VenueService;
