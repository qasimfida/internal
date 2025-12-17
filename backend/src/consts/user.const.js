// Initialize Module
const UserConst = {};

UserConst.createFields = [
  "name",
  "email",
  "password",
  "phone",
  "dob",
  "bio",
  "type",
];

UserConst.updateFields = ["name", "phone", "dob", "bio", "type", "status"];

UserConst.searchOptions = ["name", "type", "bio", "email"];

UserConst.sortOptions = ["name", "dob", "createdAt"];

UserConst.filterOptions = ["type", "status"];

// Projections
UserConst.userAuthP = "name email password phone dob bio type status";
UserConst.userP = "name email phone dob bio type status";

export default UserConst;
