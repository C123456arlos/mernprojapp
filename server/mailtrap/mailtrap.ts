



import FormData from "form-data"; // form-data v4.0.1
import Mailgun from "mailgun.js"
import { htmlContent } from "./htmlEmail.ts";

import dotenv from 'dotenv'

dotenv.config()
 const mailgun = new Mailgun(FormData);

 export const mg = mailgun.client({
    username: "api",

   key:process.env.API_MAIL_KEY
  })