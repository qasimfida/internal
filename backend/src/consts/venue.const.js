// Initialize Module
const VenueConst = {};

VenueConst.createFields = [
  "_created_by",
  "_created_by_organization",
  "_owned_by",
  "_owned_by_organization",
  "name",
  "description",
  "address",
  "geocode",
  "capacity",
  "liquor_license",
  "verified",
];

VenueConst.updateFields = [
  "_created_by",
  "_created_by_organization",
  "_owned_by",
  "_owned_by_organization",
  "name",
  "description",
  "address",
  "geocode",
  "capacity",
  "liquor_license",
  "verified",
];

VenueConst.searchOptions = [
  "name",
  "description",
  "address.street_address",
  "address.locality",
  "address.administrative_area",
  "address.postal_code",
  "address.country",
];

VenueConst.sortOptions = ["capacity", "createdAt"];
VenueConst.filterOptions = [
  "_created_by",
  "_created_by_organization",
  "_owned_by",
  "_owned_by_organization",
  "liquor_license",
  "verified",
];

// Projections
VenueConst.venueP =
  "_created_by _created_by_organization _owned_by _owned_by_organization name description address geocode capacity liquor_license verified createdAt";

export default VenueConst;
