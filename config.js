import dotenv from "dotenv";
dotenv.config();

export const config = {
  apiwap: {
    key: process.env.APIWAP_KEY,
    baseUrl: process.env.APIWAP_BASEURL,
  },
};
