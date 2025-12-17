// External Modules:
import createError from "http-errors";
import AWS from "aws-sdk";

// Internal Modules:
import config from "../config/index.js";

// Initialize Module
const UploadController = {};

const s3 = new AWS.S3({
  accessKeyId: config.aws_access_key_id,
  secretAccessKey: config.aws_secret_access_key,
  region: config.aws_region,
});

UploadController.getPresignedUrl = async (req, res, next) => {
  try {
    const { fileName, fileType, imageType } = req.query;

    const s3Params = {
      Bucket: config.aws_s3bucket,
      Key: `${imageType}/${Date.now()}-${fileName}`,
      Expires: 60,
      ContentType: fileType,
      ACL: "public-read",
    };

    s3.getSignedUrl("putObject", s3Params, (err, url) => {
      if (err) {
        console.log({ err });
        return res
          .status(500)
          .json({ error: "Failed to generate presigned URL" });
      }
      res.status(200).json({ url, key: s3Params.Key });
    });
  } catch (error) {
    next(createError(500, error));
  }
};

UploadController.deleteFile = async (req, res, next) => {
  const { key } = req.body;

  const s3Params = {
    Bucket: config.aws_s3bucket,
    Key: key,
  };

  try {
    await s3.deleteObject(s3Params).promise();
    res.status(200).json({ message: "File deleted successfully" });
  } catch (error) {
    next(createError(500, error));
  }
};

export default UploadController;
