import EventConst from "../consts/event.const.js";
import EventModel from "../models/Event.model.js";
import GlobalUtils from "../utils/global.utils.js";
import MongooseUtils from "../utils/mongoose.utils.js";

// Initialize Module
const EventService = {};

EventService.createOne = async (payload) => {
  try {
    const newData = new EventModel(payload);
    const result = await newData.save();
    return result;
  } catch (error) {
    throw error;
  }
};

EventService.findOneById = async (id) => {
  try {
    let query = { _id: id };
    let data = await EventModel.findById(query, EventConst.eventP)
      .populate("_venue")
      .populate("_created_by")
      .populate("_organization")
      .lean();
    return data;
  } catch (error) {
    throw error;
  }
};

EventService.find = async (reqQuery) => {
  const { page, limit, skip, sortBy, sortOrder } =
    GlobalUtils.calculatePagination(reqQuery);

  const query = MongooseUtils.searchCondition(
    reqQuery,
    EventConst.searchOptions,
    EventConst.filterOptions,
    EventConst.dateRangeOptions,
  );
  const sort = { [sortBy]: sortOrder };
  try {
    const result = await EventModel.find(query, EventConst.eventP)
      // .populate("_venue")
      // .populate("_created_by")
      // .populate("_organization")
      .sort(sort)
      .skip(skip)
      .limit(limit);
    const total = await EventModel.countDocuments(query);
    return { data: result, meta: { page, limit, total } };
  } catch (error) {
    throw error;
  }
};

EventService.updateOneById = async (id, payload) => {
  try {
    let query = { _id: id };
    let options = { new: true, select: EventConst.eventP };
    const result = await EventModel.findOneAndUpdate(query, payload, options);
    return result;
  } catch (error) {
    throw error;
  }
};

EventService.deleteOneById = async (id) => {
  try {
    let query = { _id: id };
    let result = await EventModel.findOneAndDelete(query);
    return result;
  } catch (error) {
    throw error;
  }
};

EventService.artistScheduleConflict = async (
  artistId,
  newEventStart,
  newEventEnd,
) => {
  try {
    let result = await EventModel.findOne({
      _artists: artistId,
      $or: [
        {
          event_start: { $lt: newEventEnd },
          event_end: { $gt: newEventStart },
        },
        {
          lineup: {
            $elemMatch: {
              _artist_id: artistId,
              start_time: { $lt: newEventEnd },
              end_time: { $gt: newEventStart },
            },
          },
        },
      ],
    });
    return result;
  } catch (error) {
    throw error;
  }
};

export default EventService;
