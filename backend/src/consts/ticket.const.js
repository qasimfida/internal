// Initialize Module
const TicketConst = {};

TicketConst.createFields = [];

TicketConst.updateFields = [];

TicketConst.searchOptions = [];

TicketConst.sortOptions = ["createdAt"];

TicketConst.filterOptions = [];

TicketConst.dateRangeOptions = [];

// Projections
TicketConst.ticketP = "";

// Enums
TicketConst.types = {
  FREE: "free",
  PAID: "paid",
  RESERVE: "reserve",
};

TicketConst.privacy = {
  PUBLIC: "public",
  PRIVATE: "private",
};
TicketConst.currencies = {
  COL: "COL",
  USD: "USD",
  SAR: "SAR",
  UED: "UED",
  POUND: "POUND",
};

export default TicketConst;
