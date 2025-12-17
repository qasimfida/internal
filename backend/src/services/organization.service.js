import OrganizationConst from "../consts/organization.const.js";
import GlobalUtils from "../utils/global.utils.js";
import MongooseUtils from "../utils/mongoose.utils.js";
import OrganizationModel from "./../models/Organization.model.js";
import UserConst from "./../consts/user.const.js";

// Initialize Module
const OrganizationService = {};

OrganizationService.createOne = async (payload) => {
  try {
    const newData = new OrganizationModel(payload);
    await newData.save();

    const result = await OrganizationModel.findById(
      { _id: newData?._id },
      OrganizationConst.organizationP,
    )
      .populate({ path: "_created_by", select: UserConst.userP })
      .lean();

    return result;
  } catch (error) {
    throw error;
  }
};

OrganizationService.findOneById = async (id) => {
  try {
    let query = { _id: id };
    let user = await OrganizationModel.findById(
      query,
      OrganizationConst.organizationP,
    )
      .populate({ path: "_created_by", select: UserConst.userP })
      .lean();
    return user;
  } catch (error) {
    throw error;
  }
};

OrganizationService.find = async (reqQuery) => {
  const { page, limit, skip, sortBy, sortOrder } =
    GlobalUtils.calculatePagination(reqQuery);

  const query = MongooseUtils.searchCondition(
    reqQuery,
    OrganizationConst.searchOptions,
    OrganizationConst.filterOptions,
  );
  const sort = { [sortBy]: sortOrder };
  try {
    const users = await OrganizationModel.find(
      query,
      OrganizationConst.organizationP,
    )
      .populate({ path: "_created_by", select: UserConst.userP })
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await OrganizationModel.countDocuments(query);
    return { data: users, meta: { page, limit, total } };
  } catch (error) {
    throw error;
  }
};

OrganizationService.updateOneById = async (id, payload) => {
  try {
    let query = { _id: id };
    let options = { new: true, select: OrganizationConst.organizationP };
    const result = await OrganizationModel.findOneAndUpdate(
      query,
      payload,
      options,
    )
      .populate({ path: "_created_by", select: UserConst.userP })
      .lean();
    return result;
  } catch (error) {
    throw error;
  }
};

OrganizationService.deleteOneById = async (id) => {
  try {
    let query = { _id: id };
    let result = await OrganizationModel.findOneAndDelete(query);
    return result;
  } catch (error) {
    throw error;
  }
};

export default OrganizationService;
