import { config } from "dotenv";
import { join } from "path";

config({ path: join(process.cwd(), ".env") });

export default {
  name: process.env.NAME,
  env: process.env.NODE_ENV,
  port: process.env.PORT,
  allowed_origins: process.env.ALLOWED_ORIGINS.split(","),
  database_url: process.env.DATABASE_URL,

  access_token: process.env.ACCESS_TOKEN,
  refresh_token: process.env.REFRESH_TOKEN,
  jwt_secret: process.env.JWT_SECRET,

  __dirname: process.cwd(),
  static_folder_path: join(process.cwd(), process.env.STATIC_FOLDER_PATH),
  user_directory: process.env.USER_DIRECTORY,
  event_directory: process.env.EVENT_DIRECTORY,
  organization_directory: process.env.ORGANIZATION_DIRECTORY,
  default_upload_size: process.env.DEFAULT_UPLOAD_SIZE,

  mail_host: process.env.MAIL_HOST,
  mail_port: process.env.MAIL_PORT,
  mail_user: process.env.MAIL_USER,
  mail_pass: process.env.MAIL_PASS,

  aws_region: process.env.AWS_REGION,
  aws_s3bucket: process.env.AWS_S3BUCKET,
  aws_s3bucket_url: process.env.AWS_S3BUCKET_URL,
  aws_access_key_id: process.env.AWS_ACCESS_KEY_ID,
  aws_secret_access_key: process.env.AWS_SECRET_ACCESS_KEY,

  //Generate in Runtime
  server_url: "",
};
