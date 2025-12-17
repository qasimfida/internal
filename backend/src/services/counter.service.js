import CounterConst from "../consts/counter.const.js";
import CounterModel from "../models/Counter.model.js";

// Initialize Module
const CounterService = {};

CounterService.getNextEventId = async () => {
  try {
    // Find the last generated counter document which is not used
    let exists = await CounterModel.findOne({
      _id: CounterConst._id.EVENT,
      isUsed: false,
    });

    // If there is no unused counter document, create a new one
    if (exists) {
      return `E-${exists.seq.toString().padStart(5, "0")}`;
    } else {
      let counter = await CounterModel.findByIdAndUpdate(
        {
          _id: CounterConst._id.EVENT,
        },
        {
          $inc: { seq: 1 },
          isUsed: false,
        },
        {
          new: true,
          upsert: true,
        },
      );
      return `E-${counter.seq.toString().padStart(5, "0")}`;
    }
  } catch (error) {
    throw error;
  }
};

CounterService.getNextOrganizationId = async () => {
  try {
    // Find the last generated counter document which is not used
    let exists = await CounterModel.findOne({
      _id: CounterConst._id.ORGANIZATION,
      isUsed: false,
    });

    // If there is no unused counter document, create a new one
    if (exists) {
      return `O-${exists.seq.toString().padStart(5, "0")}`;
    } else {
      let counter = await CounterModel.findByIdAndUpdate(
        {
          _id: CounterConst._id.ORGANIZATION,
        },
        {
          $inc: { seq: 1 },
          isUsed: false,
        },
        {
          new: true,
          upsert: true,
        },
      );
      return `O-${counter.seq.toString().padStart(5, "0")}`;
    }
  } catch (error) {
    throw error;
  }
};

CounterService.updateCounter = async (id, payload) => {
  try {
    let query = { _id: id };
    const result = await CounterModel.findOneAndUpdate(query, payload);
    return result;
  } catch (error) {
    throw error;
  }
};

CounterService.getNextEventIdForSeed = async () => {
  try {
    let counter = await CounterModel.findByIdAndUpdate(
      {
        _id: CounterConst._id.EVENT,
      },
      {
        $inc: { seq: 1 },
        isUsed: true,
      },
      {
        new: true,
        upsert: true,
      },
    );
    return `E-${counter.seq.toString().padStart(5, "0")}`;
  } catch (error) {
    throw error;
  }
};

CounterService.getNextOrganizationIdForSeed = async () => {
  try {
    let counter = await CounterModel.findByIdAndUpdate(
      {
        _id: CounterConst._id.ORGANIZATION,
      },
      {
        $inc: { seq: 1 },
        isUsed: true,
      },
      {
        new: true,
        upsert: true,
      },
    );
    return `O-${counter.seq.toString().padStart(5, "0")}`;
  } catch (error) {
    throw error;
  }
};

CounterService.getNextVenueIdForSeed = async () => {
  try {
    let counter = await CounterModel.findByIdAndUpdate(
      {
        _id: CounterConst._id.VENUE,
      },
      {
        $inc: { seq: 1 },                                                                                                                                                                      
        isUsed: true,
      },
      {
        new: true,
        upsert: true,
      },
    );
    return `V-${counter.seq.toString().padStart(5, "0")}`;
  } catch (error) {
    throw error;
  }
};

export default CounterService;
