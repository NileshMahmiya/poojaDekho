import { contactUs, fetchAllContactUs, updateContactUs,  } from "../controller/contact-us.controller.js";
import express from "express"


const contactUsRouter = express.Router()


// Add

contactUsRouter.post("/add-enquiry", contactUs)
contactUsRouter.get("/fetch-all-inquiry", fetchAllContactUs)
contactUsRouter.put("/update-inquiry/:id", updateContactUs)




export default contactUsRouter