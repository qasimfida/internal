import mongoose from "mongoose";
import DbConnection from "./db.js";

// Configuration
DbConnection.connectMongo();

// Import Models
import UserModel from "../models/User.model.js";
import OrganizationModel from "../models/Organization.model.js";
import SessionModel from "./../models/Session.model.js";
import VenueModel from "./../models/Venue.model.js";
import TicketTierModel from "./../models/TicketTier.model.js";
import EventModel from "./../models/Event.model.js";
import ArtistModel from "./../models/Artist.model.js";

//Dummy Data
import DummyData from "./data.js";
import ArrayUtils from "../utils/array.utils.js";
import EventConst from "../consts/event.const.js";
import CounterService from "../services/counter.service.js";
import CounterModel from "../models/Counter.model.js";

// Import Data
const insertData = async () => {
  try {
    //Destroy All
    await UserModel.deleteMany();
    await SessionModel.deleteMany();
    await OrganizationModel.deleteMany();
    await VenueModel.deleteMany();
    await TicketTierModel.deleteMany();
    await EventModel.deleteMany();
    await ArtistModel.deleteMany();
    await CounterModel.deleteMany();

    // Write Users Data
    let users = [];
    DummyData.users.forEach((u) => users.push(new UserModel(u)));

    // Write Organization Data
    let organizations = [];
    DummyData.organizations.forEach((o) =>
      organizations.push(
        new OrganizationModel({
          ...o,
          _created_by: ArrayUtils.getOne(users)?._id,
        }),
      ),
    );

    // Write Venues Data
    let venues = [];
    DummyData.venues.forEach(async (v) => {
      const venue_id = await CounterService.getNextVenueIdForSeed();

      venues.push(
        new VenueModel({
          ...v,
          _created_by: ArrayUtils.getOne(users)?._id,
          _organization: ArrayUtils.getOne(organizations)?._id,
          venue_id: venue_id,
        }),
      );
    });

    //Write Artists Data
    let artists = [];
    DummyData.artists.forEach((a) => {
      artists.push(
        new ArtistModel({
          ...a,
        }),
      );
    });

    //Write Ticket Tiers Data
    let events = [];
    DummyData.events.forEach(async (event) => {
      const event_id = await CounterService.getNextEventIdForSeed();

      let selectedArtists = ArrayUtils.getMany(artists);

      let newEvent = new EventModel({
        ...event,
        _created_by: ArrayUtils.getOne(users)?._id,
        _organization: ArrayUtils.getOne(organizations)?._id,
        event_id: event_id,

        artists: selectedArtists.map((a) => ({
          _artist: a._id,
          spotify_id: a.spotify_id,
        })),

        _venue: ArrayUtils.getOne(venues)?._id,
        lineup: selectedArtists.map((a) => ({
          _artist: a._id,
          start_time: new Date(),
        })),

        images: ArrayUtils.getMany(Object.values(EventConst.image_types)).map(
          (type) => ({
            type,
            url: "https://picsum.photos/768",
          }),
        ),
      });

      events.push(newEvent);
    });

    // Insert Data
    await UserModel.create(users);
    await OrganizationModel.create(organizations);
    await VenueModel.create(venues);
    await ArtistModel.create(artists);
    await EventModel.create(events);

    console.log("Data Inserted");
    process.exit();
  } catch (error) {
    console.log(`Error: ${error}`);
    process.exit(1);
  }
};

// Destroy Data
const destroyData = async () => {
  try {
    //Destroy All
    await UserModel.deleteMany();
    await SessionModel.deleteMany();
    await OrganizationModel.deleteMany();
    await VenueModel.deleteMany();
    await TicketTierModel.deleteMany();
    await EventModel.deleteMany();
    await ArtistModel.deleteMany();
    await CounterModel.deleteMany();

    // Drop the entire database
    await mongoose.connection.db.dropDatabase();

    console.log("Data Destroyed Successfully");
    process.exit();
  } catch (error) {
    console.log(`Error ${error.message}`);
    process.exit(1);
  }
};

// Handle Seeder Command
if (process.argv[2] === "-d") {
  destroyData();
} else {
  insertData();
}
