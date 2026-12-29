# Database Design — PoojaDekho (MongoDB / Mongoose 9)

All **6 active Mongoose schemas** live in `apps/api/src/models/`.
*(Removed: `Book`, `BookCategory`, `SamagriItem`, `QuantityType`, `SamagriList`, `DailyMantra`.)*

| Model | File | Key Fields | Indexes | Notes |
|---|---|---|---|---|
| `User` | `User.model.js` | `fullName`, `email` (unique, lower), `password` (`select: false`), `userType` (`user`\|`admin`), `createdBy` (`self`\|`admin`), `createdByAdmin` (ref `User`), `isActive`, `isVerified`, `status`, `loginAttempt`, `otp` (`select: false`), `otpExpiresAt`, `otpResendCount`, `otpLastSentAt`, `otpAttempts`, `isOtpVerified`, `refreshTokens[]` (`select: false`) | `userType`, `createdBy`, `isActive`, `createdAt: -1`, `{ fullName, userType }` | `toJSON`/`toObject` strip `password`, `otp`, `refreshTokens`, `__v`. Self-registration always forces `userType: "user"` + `createdBy: "self"`; admin creation allows selecting `"user"` or `"admin"` and sets `createdBy: "admin"` + `createdByAdmin`. |
| `PoojaCategory` | `poojaCategory.model.js` | `categoryName` (unique, 2–80), `description` (≤1000) | `createdAt: -1` | Delete blocked with `409` while linked poojas exist. |
| `PoojaDetails` | `pooja.model.js` | `title` (unique, 2–140), `poojaDescription` (≤5000), `price` (String), `poojaThumbnail`, `poojaPhotos[]` (non-empty), `poojaCategory` (ref `PoojaCategory`), `isMostSelling` (Boolean, default `false`) | `poojaCategory`, `isMostSelling`, `createdAt: -1`, `{ poojaCategory, createdAt: -1 }` | `price` kept as `String` for compatibility with existing DB records; `isMostSelling` powers homepage marquee carousel. |
| `BookedPooja` | `booked.pooja.model.js` | `user` (ref `User`, optional for guests), `fullName`, `mobile`, `email`, `pooja` (ref `PoojaDetails`), `status` (`pending`\|`processing`\|`completed`\|`cancelled`), `poojaDate`, embedded `address`, `bookingID` (unique `PD-XXXXXXXX`), `amount`, `currency`, `paymentStatus` (`pending`\|`paid`\|`failed`\|`not_required`), `razorpayOrderId`, `razorpayPaymentId`, `razorpaySignature` (`select: false`), `paidAt` | `user`, `email`, `pooja`, `status`, `poojaDate`, `paymentStatus`, `razorpayOrderId`, `createdAt: -1`, `{ status, createdAt: -1 }`, `{ user, createdAt: -1 }` | Unique CSPRNG booking ID; `razorpaySignature` stripped by `select: false` & `toJSON`; PII redacted on public `/trace`. |
| `UserAddress` | `user.address.model.js` | `user` (ref `User`), `fullName`, `phoneNumber`, `addressLine1/2`, `city`, `state`, `pincode`, `country`, `addressType` (`home`\|`work`\|`other`), `isDefault` | `user`, `{ user, isDefault: -1, createdAt: -1 }` | Scoped strictly to `req.user._id`. |
| `ContactUs` | `ContactUs.model.js` | `fullName`, `mobile`, `email` (lower), `queryType`, `status` (`pending`\|`contacted`\|`completed`), `message` (≤2000) | `status`, `createdAt: -1`, `{ status, createdAt: -1 }` | Emails HTML-escaped via `escapeHtml`. |

*Every model enables `{ timestamps: true }` and strips `__v` in `toJSON`.*
