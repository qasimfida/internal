import { object, string, number, boolean } from "yup";
import GlobalConst from "../consts/global.const.js";
import OrganizationConst from "../consts/organization.const.js";

const { numberExp } = GlobalConst.regexp;

// Initialize Module
const OrganizationSchema = {};

OrganizationSchema.create = object()
  .shape({
    _created_by: string().required("Created by id is required"),
    creator_description: string().optional(),
    name: string().required("Name is required."),
    description: string().optional(),
    website: string().optional(),
    address: object()
      .shape({
        query: string().optional(),
        address_line_one: string().optional(),
        address_line_two: string().optional(),
        locality: string().optional(),
        administrative_area: string().optional(),
        postal_code: string().optional(),
        country: string().optional(),
      })
      .optional(),
    geocode: object()
      .shape({
        latitude: number().default(0.0).optional(),
        longitude: number().default(0.0).optional(),
      })
      .optional(),
    image: object()
      .shape({
        url: string().optional(),
        caption: string().optional(),
      })
      .optional(),
    facebookID: string().optional(),
    instagramID: string().optional(),
    twitterID: string().optional(),
    status: boolean().default(false).optional(),
  })
  .strict()
  .noUnknown();

OrganizationSchema.update = object()
  .shape({
    _created_by: string().required(),
    creator_description: string().optional(),
    name: string().optional(),
    description: string().optional(),
    website: string().optional(),
    address: object()
      .shape({
        query: string().optional(),
        address_line_one: string().optional(),
        address_line_two: string().optional(),
        locality: string().optional(),
        administrative_area: string().optional(),
        postal_code: string().optional(),
        country: string().optional(),
      })
      .optional(),
    geocode: object()
      .shape({
        latitude: number().optional(),
        longitude: number().optional(),
      })
      .optional(),
    image: object()
      .shape({
        url: string().optional(),
        caption: string().optional(),
      })
      .optional(),
    facebookID: string().optional(),
    instagramID: string().optional(),
    twitterID: string().optional(),
    status: boolean().optional(),
  })
  .strict()
  .noUnknown();

OrganizationSchema.fetchAll = object()
  .shape({
    search: string().typeError("Search Value Should Be String"),
    page: string().optional().matches(numberExp, "Invalid Page"),
    limit: string().optional().matches(numberExp, "Invalid limit"),
    sortBy: string()
      .optional()
      .oneOf(OrganizationConst.sortOptions, "Invalid sortBy value"),
    sortOrder: string()
      .optional()
      .oneOf(["asc", "desc"], "Invalid sortOrder value"),
    // Filters
    status: string().optional().oneOf(["true", "false"], "Invalid Status!"),
  })
  .strict()
  .noUnknown();

export default OrganizationSchema;
