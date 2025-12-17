import { object, string } from "yup";
import GlobalConst from "../consts/global.const.js";
import UploadConst from "../consts/upload.const.js";

// Initialize Module
const UploadSchema = {};

UploadSchema.generatePresignedUrl = object()
  .shape({
    fileName: string().required("Filename is required!"),
    fileType: string()
      .required("File type is required")
      .oneOf(GlobalConst.supportedMimetypes.image, "Invalid file type"),
    imageType: string()
      .required("Image type is required")
      .oneOf(UploadConst.allowedImageTypes, "Invalid image type"),
  })
  .strict()
  .noUnknown();

UploadSchema.deleteFile = object()
  .shape({
    key: string().required("File key is required!"),
  })
  .strict()
  .noUnknown();

export default UploadSchema;
