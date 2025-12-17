import { boolean, number, object, string } from "yup";
import GlobalConst from "../consts/global.const.js";
import VenueConst from "../consts/venue.const.js";

const { numberExp, objectIdExp } = GlobalConst.regexp;

// Initialize Module
const VenueSchema = {};

VenueSchema.create = object()
  .shape({
    _created_by: string()
      .required("Created by ID is Required!")
      .matches(objectIdExp, "Invalid Created by ID!"),
    _created_by_organization: string()
      .required("Created by organization ID is Required!")
      .matches(objectIdExp, "Invalid Created by organization ID!"),
    _owned_by: string()
      .required("Owned by ID is Required!")
      .matches(objectIdExp, "Invalid Owned by ID!"),
    _owned_by_organization: string()
      .required("Owned by organization ID is Required!")
      .matches(objectIdExp, "Invalid Owned by organization ID!"),
    name: string().required("Name is required"),
    description: string().optional(),
    address: object()
      .shape({
        street_address: string(),
        locality: string(),
        administrative_area: string(),
        postal_code: string(),
        country: string(),
      })
      .optional(),
    geocode: object()
      .shape({
        latitude: number(),
        longitude: number(),
      })
      .optional(),
    capacity: number()
      .notRequired()
      .typeError("Capacity must be a number")
      .test(
        "is-valid",
        "Invalid Capacity Value",
        (value) => value === undefined || numberExp.test(String(value)),
      ),
    liquor_license: boolean()
      .optional()
      .oneOf([true, false], "Invalid Liqur License!"),
    verified: boolean()
      .optional()
      .oneOf([true, false], "Invalid Verification Status!"),
  })
  .strict()
  .noUnknown();

VenueSchema.update = object()
  .shape({
    _created_by: string()
      .optional()
      .matches(objectIdExp, "Invalid Created by ID!"),
    _created_by_organization: string()
      .optional()
      .matches(objectIdExp, "Invalid Created by organization ID!"),
    _owned_by: string().optional().matches(objectIdExp, "Invalid Owned by ID!"),
    _owned_by_organization: string()
      .optional()
      .matches(objectIdExp, "Invalid Owned by organization ID!"),
    name: string().optional(),
    description: string().optional(),
    address: object()
      .shape({
        street_address: string(),
        locality: string(),
        administrative_area: string(),
        postal_code: string(),
        country: string(),
      })
      .optional(),
    geocode: object()
      .shape({
        latitude: number(),
        longitude: number(),
      })
      .optional(),
    capacity: number()
      .notRequired()
      .typeError("Capacity must be a number")
      .test(
        "is-valid",
        "Invalid Capacity Value",
        (value) => value === undefined || numberExp.test(String(value)),
      ),
    liquor_license: boolean()
      .optional()
      .oneOf([true, false], "Invalid Liqur License!"),
    verified: boolean()
      .optional()
      .oneOf([true, false], "Invalid Verification Status!"),
  })
  .strict()
  .noUnknown();

VenueSchema.fetchAll = object()
  .shape({
    search: string().typeError("Search Value Should Be String"),
    page: string().optional().matches(numberExp, "Invalid Page"),
    limit: string().optional().matches(numberExp, "Invalid limit"),
    sortBy: string()
      .optional()
      .oneOf(VenueConst.sortOptions, "Invalid sortBy value"),
    sortOrder: string()
      .optional()
      .oneOf(["asc", "desc"], "Invalid sortOrder value"),
    // Filters
    _created_by: string()
      .optional()
      .matches(objectIdExp, "Invalid Created by ID!"),
    _created_by_organization: string()
      .optional()
      .matches(objectIdExp, "Invalid Created by organization ID!"),
    _owned_by: string().optional().matches(objectIdExp, "Invalid Owned by ID!"),
    _owned_by_organization: string()
      .optional()
      .matches(objectIdExp, "Invalid Owned by organization ID!"),
    liquor_license: string()
      .optional()
      .oneOf(["true", "false"], "Invalid Liqur License!"),
    verified: string()
      .optional()
      .oneOf(["true", "false"], "Invalid Verification Status!"),
  })
  .strict()
  .noUnknown();

export default VenueSchema;
