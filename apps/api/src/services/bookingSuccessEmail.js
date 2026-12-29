import escapeHtml from "../utils/escapeHtml.js";

const formatAddress = (address) => {
  if (!address) return "";
  if (typeof address === "string") return escapeHtml(address);
  return [
    address.fullName,
    address.addressLine1,
    address.addressLine2,
    [address.city, address.state, address.pincode].filter(Boolean).join(", "),
    address.country,
  ]
    .filter(Boolean)
    .map((line) => escapeHtml(line))
    .join("<br />");
};

const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return escapeHtml(String(value ?? ""));
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
};

const bookingSuccessEmail = ({
  bookingID,
  pooja,
  poojaDate,
  fullName,
  mobile,
  email,
  address,
  amount = 0,
  paymentStatus = "not_required",
  razorpayPaymentId = null,
}) => {
  const safeName = escapeHtml(fullName);
  const safePooja = escapeHtml(pooja);
  const safeMobile = escapeHtml(mobile);
  const safeEmail = escapeHtml(email);
  const safeBookingId = escapeHtml(bookingID || "Pending");
  const safePaymentId = razorpayPaymentId ? escapeHtml(razorpayPaymentId) : null;
  const formattedAddress = formatAddress(address);
  const formattedDate = formatDate(poojaDate);
  const paymentRow =
    paymentStatus === "paid" && amount > 0
      ? `<tr>
                  <td style="padding:12px 0; color:#5A544C; border-bottom:1px solid #EFE0BF;">Payment</td>
                  <td align="right" style="padding:12px 0; color:#183B32; font-weight:bold; border-bottom:1px solid #EFE0BF;">Paid &#8377;${escapeHtml(String(amount))}${safePaymentId ? ` (${safePaymentId})` : ""}</td>
                </tr>`
      : "";

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pooja Booking Confirmed — ${safeBookingId}</title>
</head>
<body style="margin:0; padding:0; background:#FFF8E9; font-family:Georgia, 'Times New Roman', serif; color:#472D22;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFF8E9; padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background:#FFFDF7; border:1px solid #B58A3B;">
          <tr>
            <td align="center" style="background:#472D22; padding:32px 24px;">
              <p style="margin:0; font-size:11px; letter-spacing:3px; text-transform:uppercase; color:#D7B670; font-family:Arial, sans-serif;">PoojaDekho</p>
              <h1 style="margin:10px 0 0; font-size:28px; font-weight:normal; color:#FFF8E9;">Booking Confirmed</h1>
              <p style="margin:8px 0 0; font-size:14px; color:#E8DCC8; font-family:Arial, sans-serif;">Your sacred ritual request has been received with devotion.</p>
            </td>
          </tr>

          <tr>
            <td style="padding:28px 32px 16px;">
              <h2 style="margin:0 0 10px; font-size:22px; font-weight:normal; color:#472D22;">Namaste ${safeName},</h2>
              <p style="margin:0; font-size:14px; line-height:1.7; color:#5A3E31; font-family:Arial, sans-serif;">
                Thank you for choosing PoojaDekho. Use the Booking ID below to track the live status of your ceremony anytime on our website.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:8px 32px 20px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F6E9CE; border:1px solid #B58A3B;">
                <tr>
                  <td align="center" style="padding:18px;">
                    <p style="margin:0; font-size:10px; letter-spacing:2.5px; text-transform:uppercase; color:#7C5E4E; font-family:Arial, sans-serif;">Your Booking ID</p>
                    <p style="margin:6px 0 0; font-size:26px; font-weight:bold; letter-spacing:2px; color:#C46A24; font-family:'Courier New', monospace;">${safeBookingId}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:0 32px 20px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #E5D4B3; font-family:Arial, sans-serif; font-size:14px;">
                <tr>
                  <td style="padding:12px 0; color:#7C5E4E; border-bottom:1px solid #EFE0BF;">Pooja</td>
                  <td align="right" style="padding:12px 0; color:#472D22; font-weight:bold; border-bottom:1px solid #EFE0BF;">${safePooja}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0; color:#7C5E4E; border-bottom:1px solid #EFE0BF;">Preferred Date</td>
                  <td align="right" style="padding:12px 0; color:#472D22; font-weight:bold; border-bottom:1px solid #EFE0BF;">${formattedDate}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0; color:#7C5E4E; border-bottom:1px solid #EFE0BF;">Mobile</td>
                  <td align="right" style="padding:12px 0; color:#472D22; border-bottom:1px solid #EFE0BF;">${safeMobile}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0; color:#7C5E4E; border-bottom:1px solid #EFE0BF;">Email</td>
                  <td align="right" style="padding:12px 0; color:#472D22; border-bottom:1px solid #EFE0BF;">${safeEmail}</td>
                </tr>
                ${paymentRow}
                <tr>
                  <td valign="top" style="padding:12px 0; color:#7C5E4E;">Address</td>
                  <td align="right" style="padding:12px 0; color:#472D22; line-height:1.5;">${formattedAddress}</td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:20px 24px; background:#F8EED8; border-top:1px solid #E5D4B3; font-family:Arial, sans-serif; font-size:12px; color:#6E4E3E;">
              Our pandit coordinator will reach out shortly to confirm muhurat and samagri details.<br /><br />
              <span style="color:#472D22; font-family:Georgia, serif; font-style:italic;">Shubham Karoti Kalyanam — PoojaDekho</span>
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

export default bookingSuccessEmail;
