// External Modules:
import createError from "http-errors";

// Internal Modules:
import GlobalUtils from "../utils/global.utils.js";
import EventService from "./../services/event.service.js";
import EventConst from "../consts/event.const.js";
import CounterService from "../services/counter.service.js";

// Initialize Module
const EventController = {};

EventController.getNextEventID = async (req, res, next) => {
  try {
    let data = await CounterService.getNextEventId();
    let response = GlobalUtils.fromatResponse(
      { id: data },
      "Single event id fetch success!",
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

EventController.scheduleConflicts = async (req, res, next) => {
  let { artistId, newEventStart, newEventEnd } = req.query;
  console.log(artistId, newEventStart, newEventEnd);
  
  try {
    let data = await EventService.artistScheduleConflict(
      artistId,
      newEventStart,
      newEventEnd,
    );

    let response = GlobalUtils.fromatResponse(
      data,
      data?.length > 0
        ? "Schedule conflicts found!"
        : "No schedule conflicts found!",
    );

    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

EventController.createEvent = async (req, res, next) => {
  try {
    let payload = GlobalUtils.fieldsFromObject(
      req.body,
      EventConst.createFields,
    );

    let result = await EventService.createOne(payload);
    let response = GlobalUtils.fromatResponse(result, "Event Create Success!");
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

EventController.getSingleEvent = async (req, res, next) => {
  try {
    let data = await EventService.findOneById(req.params.id);
    let response = GlobalUtils.fromatResponse(
      data,
      "Single event Fetch success!",
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

EventController.allEvents = async (req, res, next) => {
  try {
    let result = await EventService.find(req.query);
    let response = GlobalUtils.fromatResponse(
      result?.data,
      "All events fetch success",
      result?.meta,
    );
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

EventController.updateEvent = async (req, res, next) => {
  try {
    let id = req.params.id;
    let payload = GlobalUtils.fieldsFromObject(
      req.body,
      EventConst.updateFields,
    );

    let result = await EventService.updateOneById(id, payload);
    let response = GlobalUtils.fromatResponse(result, "Event update success!");
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

EventController.deleteEvent = async (req, res, next) => {
  try {
    let id = req.params.id;
    let result = EventService.deleteOneById(id);
    let response = GlobalUtils.fromatResponse(result, "Event delete success!");
    res.status(200).json(response);
  } catch (error) {
    next(createError(500, error));
  }
};

export default EventController;
