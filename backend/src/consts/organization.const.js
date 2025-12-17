// Initialize Module
const OrganizationConst = {};

OrganizationConst.createFields = [
  "_created_by",
  "name",
  "description",
  "website",
  "address",
  "geocode",
  "image",
  "facebookID",
  "instagramID",
  "twitterID",
  "status",
];

OrganizationConst.updateFields = [
  "_created_by",
  "name",
  "description",
  "website",
  "address",
  "geocode",
  "image",
  "facebookID",
  "instagramID",
  "twitterID",
  "status",
];

OrganizationConst.searchOptions = [
  "name",
  "description",
  "address.query",
  "address.address_line_one",
  "address.address_line_two",
  "address.locality",
  "address.administrative_area",
  "address.postal_code",
  "address.country",
];

OrganizationConst.sortOptions = ["name", "createdAt"];
OrganizationConst.filterOptions = ["status"];

// Projections
OrganizationConst.organizationP =
  "_created_by name description website address geocode image facebookID instagramID twitterID status";

export default OrganizationConst;
