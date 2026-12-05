export const htmlContent = `
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <title>Email Verify</title>
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" type="text/css">
  <style type="text/css">
body{
font-family:Arial, sans-serif;
background-color:#f4f4f4;
margin:0;
padding:0;
}
.container{
max-width:600px;
margin:0 auto;
padding:20px;
background-color:#ffffff;
border-radius:10px;
box-shadow:0 0 10px rgba(0, 0, 0, 0.1);
}
.header{
text-align:center;
padding:20px 0;
}
.header h1{
margin:0;
color:#333333;
}
.content{
padding:20px;
text-align:center;
}
.content h2{
color:#333333;
}
.content p{
color:#666666;
font-size:16px;
line-height:1.5;
}
.content .code{
font-size:24px;
font-weight:bold;
color:#333333;
margin:20px 0;
padding:10px;
border:1px solid #dddddd;
border-radius:5px;
background-color:#f9f9f9;
}
.footer{
text-align:center;
padding:20px;
font-size:14px;
color:#999999;
}
</style>

</head>
<body>
<div class='container>
<div class='header'>
<h1>verify your email</h1>
</div>
<div class='content'>
<h2>app</h2>
<p>thank you for registering</p>
<div class='code'>{verificationToken}</div>
<p>if you did not request this ignore this email</p>
</div>
<div class='footer'>
<p>2026</p>
</div>
</div>
</body>
</html>
`
export const generateWelcomeEmailHtml = (name: string) => {
    return `
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <title>Email Verify</title>
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" type="text/css">
  <style type="text/css">
body{
font-family:Arial, sans-serif;
background-color:#f4f4f4;
margin:0;
padding:0;
}
.container{
max-width:600px;
margin:0 auto;
padding:20px;
background-color:#ffffff;
border-radius:10px;
box-shadow:0 0 10px rgba(0, 0, 0, 0.1);
}
.header{
text-align:center;
padding:20px 0;
}
.header h1{
margin:0;
color:#333333;
}
.content{
padding:20px;
text-align:center;
}
.content h2{
color:#333333;
}
.content p{
color:#666666;
font-size:16px;
line-height:1.5;
}
.content .code{
font-size:24px;
font-weight:bold;
color:#333333;
margin:20px 0;
padding:10px;
border:1px solid #dddddd;
border-radius:5px;
background-color:#f9f9f9;
}
.footer{
text-align:center;
padding:20px;
font-size:14px;
color:#999999;
}
</style>
</head>
<body>
<div class='container>
<div class='header'>
<h1>verify your email</h1>
</div>
<div class='content'>
<h2>app</h2>
<p>thank you for registering</p>
<div class='code'>${name}</div>
<p>if you did not request this ignore this email</p>
</div>
<div class='footer'>
<p>2026</p>
</div>
</div>
</body>
</html>
    `
}
export const generatePasswordResetEmailHtml = (resetURL:string) => {
    return `
    <!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>email verification</title>
<style>
body{
font-family:Arial, sans-serif;
background-color:#f4f4f4;
margin:0;
padding:0;
}
.container{
max-width:600px;
margin:0 auto;
padding:20px;
background-color:#ffffff;
border-radius:10px;
box-shadow:0 0 10px rgba(0, 0, 0, 0.1);
}
.header{
text-align:center;
padding:20px 0;
}
.header h1{
margin:0;
color:#333333;
}
.content{
padding:20px;
text-align:center;
}
.content h2{
color:#333333;
}
.content p{
color:#666666;
font-size:16px;
line-height:1.5;
}
.content .code{
font-size:24px;
font-weight:bold;
color:#333333;
margin:20px 0;
padding:10px;
border:1px solid #dddddd;
border-radius:5px;
background-color:#f9f9f9;
}
.footer{
text-align:center;
padding:20px;
font-size:14px;
color:#999999;
}
</style>
</head>
<body>
<div class='container>
<div class='header'>
<h1>verify your email</h1>
</div>
<div class='content'>
<h2>app</h2>
<p>thank you for registering</p>
<div class='code'>${resetURL}}</div>
<p>if you did not request this ignore this email</p>
</div>
<div class='footer'>
<p>2026</p>
</div>
</div>
</body>
</html>
    `
}
export const generateResetSuccessEmailHtml = () => {
    return `
    <!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>email verification</title>
<style>
body{
font-family:Arial, sans-serif;
background-color:#f4f4f4;
margin:0;
padding:0;
}
.container{
max-width:600px;
margin:0 auto;
padding:20px;
background-color:#ffffff;
border-radius:10px;
box-shadow:0 0 10px rgba(0, 0, 0, 0.1);
}
.header{
text-align:center;
padding:20px 0;
}
.header h1{
margin:0;
color:#333333;
}
.content{
padding:20px;
text-align:center;
}
.content h2{
color:#333333;
}
.content p{
color:#666666;
font-size:16px;
line-height:1.5;
}
.content .code{
font-size:24px;
font-weight:bold;
color:#333333;
margin:20px 0;
padding:10px;
border:1px solid #dddddd;
border-radius:5px;
background-color:#f9f9f9;
}
.footer{
text-align:center;
padding:20px;
font-size:14px;
color:#999999;
}
</style>
</head>
<body>
<div class='container>
<div class='header'>
<h1>verify your email</h1>
</div>
<div class='content'>
<h2>app</h2>
<p>thank you for registering</p>
<div class='code'>success</div>
<p>if you did not request this ignore this email</p>
</div>
<div class='footer'>
<p>2026</p>
</div>
</div>
</body>
</html>
    `
}



// export const htmlContent = `
// <!DOCTYPE html>
// <html xmlns="http://www.w3.org/1999/xhtml">

// <head>
//   <title>Email Verify</title>
//   <meta http-equiv="X-UA-Compatible" content="IE=edge">
//   <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" type="text/css">
//   <style type="text/css">
// body{
// font-family:Arial, sans-serif;
// background-color:#f4f4f4;
// margin:0;
// padding:0;
// }
// .container{
// max-width:600px;
// margin:0 auto;
// padding:20px;
// background-color:#ffffff;
// border-radius:10px;
// box-shadow:0 0 10px rgba(0, 0, 0, 0.1);
// }
// .header{
// text-align:center;
// padding:20px 0;
// }
// .header h1{
// margin:0;
// color:#333333;
// }
// .content{
// padding:20px;
// text-align:center;
// }
// .content h2{
// color:#333333;
// }
// .content p{
// color:#666666;
// font-size:16px;
// line-height:1.5;
// }
// .content .code{
// font-size:24px;
// font-weight:bold;
// color:#333333;
// margin:20px 0;
// padding:10px;
// border:1px solid #dddddd;
// border-radius:5px;
// background-color:#f9f9f9;
// }
// .footer{
// text-align:center;
// padding:20px;
// font-size:14px;
// color:#999999;
// }
// </style>
// </head>
// <body>
// <div class='container>
// <div class='header'>
// <h1>verify your email</h1>
// </div>
// <div class='content'>
// <h2>app</h2>
// <p>thank you for registering</p>
// <div class='code'>{verificationToken}</div>
// <p>if you did not request this ignore this email</p>
// </div>
// <div class='footer'>
// <p>2026</p>
// </div>
// </div>
// </body>
// </html>
// `





// <body>
//   <table width="100%" cellspacing="0" cellpadding="0" border="0" align="center" bgcolor="#F6FAFB">
//     <tbody>
//       <tr>
//         <td valign="top" align="center">
//           <table class="container" width="600" cellspacing="0" cellpadding="0" border="0">
//             <tbody>
//               <tr>
//                 <td class="main-content">
//                   <table width="100%" cellspacing="0" cellpadding="0" border="0">
//                     <tbody>
//                       <tr>
//                         <td style="padding: 0 0 24px; font-size: 18px; line-height: 150%; font-weight: bold;">
//                           Verify your email
//                         </td>
//                       </tr>
//                       <tr>
//                         <td style="padding: 0 0 10px; font-size: 14px; line-height: 150%;">
//                           You are just one step away to verify your account for this email: <span style="color: #4C83EE;">{{email}}</span>.
//                         </td>
//                       </tr>
//                       <tr>
//                         <td style="padding: 0 0 16px; font-size: 14px; line-height: 150%; font-weight: 700;">
//                           Use below OTP to verify your account.
//                         </td>
//                       </tr>
//                       <tr>
//                         <td style="padding: 0 0 24px;">
//                           <p class="button" >{{otp}}</p>
//                         </td>
//                       </tr>
//                       <tr>
//                         <td style="padding: 0 0 10px; font-size: 14px; line-height: 150%;">
//                           This OTP is valid for 24 hours.
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </td>
//       </tr>
//     </tbody>
//   </table>
// </body>