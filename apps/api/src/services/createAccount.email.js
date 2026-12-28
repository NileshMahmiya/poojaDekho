
import escapeHtml from "../utils/escapeHtml.js";

const accountCreatedEmail = (fullName, email, userType) => {
  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safeType = escapeHtml(userType);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your PoojaDekho Account Has Been Created</title>
</head>

<body style="margin:0; padding:0; background-color:#FFF8E9; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#FFF8E9; padding:40px 0;">
    <tr>
      <td align="center">

        <table width="600" cellpadding="0" cellspacing="0"
          style="max-width:600px; width:100%; background:#ffffff; border-radius:12px; overflow:hidden; border:1px solid #B58A3B;">

          <!-- Header -->
          <tr>
            <td style="background:#472D22; padding:30px; text-align:center;">
              <h1 style="margin:0; color:#FFF8E9; font-size:28px;">
                Welcome to PoojaDekho!
              </h1>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding:40px 35px; color:#472D22;">

              <h2 style="margin-top:0;">
                Hello ${safeName},
              </h2>

              <p style="font-size:16px; line-height:1.6;">
                Your PoojaDekho account has been successfully created by an administrator.
              </p>

              <p style="font-size:16px; line-height:1.6;">
                Below are your account details:
              </p>

              <!-- Account Details -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="background:#FFF8E9; border-radius:8px; margin:25px 0;">

                <tr>
                  <td style="padding:15px 20px; font-size:14px; color:#6E4E3E;">
                    Account Type
                  </td>
                  <td style="padding:15px 20px; font-size:16px; font-weight:bold; color:#C46A24; text-align:right;">
                    ${safeType}
                  </td>
                </tr>

                <tr>
                  <td style="padding:15px 20px; font-size:14px; color:#6E4E3E;">
                    Email
                  </td>
                  <td style="padding:15px 20px; font-size:16px; font-weight:bold; color:#472D22; text-align:right;">
                    ${safeEmail}
                  </td>
                </tr>

              </table>

              <p style="font-size:15px; line-height:1.6; color:#555555;">
                For your security, passwords are never sent via email. Please use the <strong>Forgot Password</strong> option or contact your administrator to set your password before logging in.
              </p>

              <p style="font-size:15px; line-height:1.6; color:#555555;">
                If you did not expect this account to be created, please contact the administrator immediately.
              </p>

              <p style="margin-top:30px; font-size:16px;">
                With devotion,<br>
                <strong>The PoojaDekho Team</strong>
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f5f5f5; padding:20px; text-align:center; color:#888888; font-size:13px;">
              This is an automated email. Please do not reply to this message.
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
  `;
};

export default accountCreatedEmail;

