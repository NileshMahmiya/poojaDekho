# Database Design — PoojaDekho (MongoDB / Mongoose 9)

All 12 existing schemas live in `apps/api/src/models/`.

| Model | File | Key Fields | References | Notes / Planned Improvements |
|---|---|---|---|---|
| `User` | `User.model.js` | `fullName`, `email` (unique, lower), `password`, `userType` (`user`\|`admin`), `status`, `isVerified`, `otp`, `loginAttempt`, `otpExpiresAt`, `otpResendCount`, `otpLastSentAt`, `isOtpVerified` | — | Phase 3B: add `otpAttempts`, `refreshTokenHash` (or session collection), replace reliance on `isOtpVerified` with signed `resetToken`; align import casing everywhere. |
| `PoojaCategory` | `poojaCategory.model.js` | `categoryName` (unique), `description` | — | Clean. |
| `PoojaDetails` | `pooja.model.js` | `title`, `poojaDescription`, `price` (String), `poojaThumbnail`, `poojaPhotos[]`, `poojaCategory` | `PoojaCategory` | Schedule future `price: String → Number` migration. |
| `BookedPooja` | `booked.pooja.model.js` | `user`, `fullName`, `mobile`, `email`, `pooja`, `status` (`pending`\|`processing`\|`completed`\|`cancelled`), `poojaDate`, embedded `address`, `bookingID` | `User` (nullable), `PoojaDetails` | Phase 3B: add `unique: true` index on `bookingID` and use CSPRNG format (e.g. `PD-XXXXXXXX`). |
| `Book` | `book.model.js` | `bookTitle`, `bookDescription`, `bookCoverImage`, `bookPdfUrl` | *(missing `BookCategory` ref)* | Optional future: link `bookCategory`. Fix `createBook` saving `bookCoverImage`. |
| `BookCategory` | `bookCategory.model.js` | `categoryName` (default `"Other"`) | — | Add `unique: true` if desired. |
| `ContactUs` | `ContactUs.model.js` | `fullName`, `mobile`, `email`, `queryType`, `status` (`pending`\|`contacted`\|`completed`), `message` | — | Clean. |
| `DailyMantra` | `daily.mantra.model.js` | `mantra` | — | Clean. |
| `QuantityType` | `quantity-type.model.js` | `typeName` (unique), `quantityShortForm` (unique) | — | Clean. |
| `SamagriItem` | `samagri-item.model.js` | `itemName` (unique), `itemQtType`, `itemQuantity` (String) | `QuantityType` | Clean. |
| `SamagriList` | `samagri.list.model.js` | `samagriListTitle`, `samagriListDescription`, `headers[{ headerTitle, samagriItems[] }]` | `SamagriItem[]` | Clean nested structure. |
| `UserAddress` | `user.address.model.js` | `user`, `fullName`, `phoneNumber`, `addressLine1/2`, `city`, `state`, `pincode`, `country`, `addressType` (`home`\|`work`\|`other`), `isDefault` | `User` | Clean. |

*Note: All schemas enable `{ timestamps: true }` except embedded `bookingAddressSchema` (`{ _id: false }`).*
