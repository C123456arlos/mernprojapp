// import { generatePasswordResetEmailHtml,  generateResetSuccessEmailHtml,  generateWelcomeEmailHtml, htmlContent } from './htmlEmail.ts'
// import {  sender } from './mailtrap.ts'
// import Mailgun from 'mailgun.js';
//   const mailgun = new Mailgun(FormData);
//   const mg = mailgun.client({
//     username: "api",
//     // key: process.env.API_KEY || "API_KEY",
//     // When you have a non-US domain, you must specify the endpoint:
//     // url: "https://api.mailgun.net"
//      
//   });
// export const sendVerificationEmail = async (email:string, verificationToken: string) => {
//     const recipients = [{ email }]
//     try {
//         const res = await mg.messages.create(sender,{
//             from: sender,
//             to: recipients,
//             subject: 'verify email',
//             // text: htmlContent.replace('{verificationToken}', verificationToken),
//             text: htmlContent,
//             category:'email verification'
//         })
//     } catch (error) {
//         console.log(error)
//         throw new Error("Failed to send email verification")
//     }
// }

import { generatePasswordResetEmailHtml, generateResetSuccessEmailHtml, generateWelcomeEmailHtml, htmlContent } from "./htmlEmail.ts";
import { mg } from "./mailtrap.ts";

export async function sendVerificationEmail(email:string, verificationToken: string) {
  // const mailgun = new Mailgun(FormData);
      //  const recipients = [{ email }]
  // const mg = mailgun.client({
  //   username: "api",
  //   // key: process.env.API_KEY || "API_KEY",
  //   // When you have a non-US domain, you must specify the endpoint:
  //   // url: "https://api.mailgun.net"
  
  // })
  const recipients=[{email}]
  try {
    const data = await mg.messages.create("sandboxd334b10d3325498ea7885978c47ecc91.mailgun.org", {
      from: "Mailgun Sandbox <postmaster@sandboxd334b10d3325498ea7885978c47ecc91.mailgun.org>",
       to: ["Carlos Ayoroa <carlosesteban.ayoroamurillo@gmail.com>"],
      subject: "test",
      html: htmlContent.replace('{verificationToken}', verificationToken),
    })
    console.log(data)
  } catch (error) {
    console.log(error)
    throw new Error('failed to send email verification')
  }
}

export const sendWelcomeEmail = async (email:string, name:string) => {
    const recipients = [{ email }]
    const htmlContent= generateWelcomeEmailHtml(name)
    // try {
    //     const res = await mg.messages.create(sender, {
    //         from: sender,
    //         to: recipients,
    //         subject:'welcoming',
    //         text: htmlContent,
    //         template_variables: {
    //             company_info_name: 'app',
    //             name:name
    //         }
    //     })
    // } catch (error) {
    //     console.log(error)
    //     throw new Error('failed to send welcome email')
  // }
    try {
    const data = await mg.messages.create("sandboxd334b10d3325498ea7885978c47ecc91.mailgun.org", {
      from: "Mailgun Sandbox <postmaster@sandboxd334b10d3325498ea7885978c47ecc91.mailgun.org>",
       to: ["Carlos Ayoroa <carlosesteban.ayoroamurillo@gmail.com>"],
      subject: "test",
      html: htmlContent,
      template_variables: {
        company_info_name: 'app',
        name:name
      }
    })
    console.log(data)
  } catch (error) {
    console.log(error)
    throw new Error('failed to send email verification')
  }
}
export const sendPasswordResetEmail = async (email: string, resetURL: string) => {
    const recipients = [{ email }]
    const htmlContent = generatePasswordResetEmailHtml(resetURL)
//     try {
//         const res = await mg.messages.create(sender, {
//             from: sender,
//             to: recipients,
//             subject:'reset password',
//             text: htmlContent,
// category:'reset password'
//         })
//     } catch (error) {
//         console.log(error)
// throw new Error('failed to reset password')
  //     }
      try {
    const data = await mg.messages.create("sandboxd334b10d3325498ea7885978c47ecc91.mailgun.org", {
      from: "Mailgun Sandbox <postmaster@sandboxd334b10d3325498ea7885978c47ecc91.mailgun.org>",
       to: ["Carlos Ayoroa <carlosesteban.ayoroamurillo@gmail.com>"],
      subject: "test",
      html: htmlContent,
      template_variables: {
        company_info_name: 'app',
        name:name
      }
    })
    console.log(data)
  } catch (error) {
    console.log(error)
    throw new Error('failed to send email verification')
  }
}
export const sendResetSuccessEmail = async (email: string) => {
    const recipients = [{ email }]
    const htmlContent =generateResetSuccessEmailHtml()
    // try {
    //     const res = await mg.messages.create(sender, {
    //         from: sender,
    //         to: recipients,
    //         subject: 'password reset success',
    //         html: htmlContent,
    //         category:'password reset'
    //     })
    // } catch (error) {
    //     console.log(error)
    //     throw new Error('failed to send password reset success email')
  // }
      try {
    const data = await mg.messages.create("sandboxd334b10d3325498ea7885978c47ecc91.mailgun.org", {
      from: "Mailgun Sandbox <postmaster@sandboxd334b10d3325498ea7885978c47ecc91.mailgun.org>",
       to: ["Carlos Ayoroa <carlosesteban.ayoroamurillo@gmail.com>"],
      subject: "test",
      html: htmlContent,
      template_variables: {
        company_info_name: 'app',
        name:name
      }
    })
    console.log(data)
  } catch (error) {
    console.log(error)
    throw new Error('failed to send email verification')
  }
}