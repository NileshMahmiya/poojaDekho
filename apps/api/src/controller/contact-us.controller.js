import ContactUs from "../models/ContactUs.model.js";
import contactUsEmailTemplate from "../services/contactUsEmailTemplate.js";
import sendMail from "../utils/send.main.js";
import contactUsThankYouEmail from "../services/contactUsThankYouEmail.js";
import escapeHtml from "../utils/escapeHtml.js";

export const contactUs = async (req, res) => {
  try {
    const { fullName, mobile, email, queryType, message } = req.body;

    if (!fullName || !mobile || !email || !queryType || !message) {
      return res.status(400).json({
        message:
          "fullName, mobile, email, queryType, message all fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

 

    const ContactUsAdd = await ContactUs.create({
      fullName: fullName.trim(),
      mobile,
      email: normalizedEmail,
      queryType,
      message,
    });

    try {
      await sendMail({
        to: process.env.ADMIN_EMAIL,
        subject: `new enquiry recieved`,
        html: contactUsEmailTemplate(
          escapeHtml(ContactUsAdd.fullName),
          escapeHtml(ContactUsAdd.mobile),
          escapeHtml(ContactUsAdd.email),
          escapeHtml(ContactUsAdd.queryType),
          escapeHtml(ContactUsAdd.message),
        ),
      });
     
      console.log("contact us email sent successfully");
    } catch (mailError) {
      console.log("Email sending failed:", mailError.message);
    }

    try {
      await sendMail({
        to: ContactUsAdd.email,
        subject: `thank you for contacting Us`,
        html: contactUsThankYouEmail(
          escapeHtml(ContactUsAdd.fullName),

          escapeHtml(ContactUsAdd.email),
          escapeHtml(ContactUsAdd.queryType),
          escapeHtml(ContactUsAdd.message),
        ),
      });
   
      console.log("contact us email sent successfully");
    } catch (mailError) {
      console.log("Email sending failed:", mailError.message);
    }

    return res.status(201).json({
      message: "Enquiry recieved thankyou",
    });
  } catch (err) {
    console.error("ContactUs Error:", err);
    return res.status(500).json({
      success: false,
      message: "something went wrong in contact us api",
    });
  }
};




export const fetchAllContactUs = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      status,
    } = req.query;

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
    const skip = (pageNum - 1) * limitNum;

    
    const filter = {};


    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { mobile: { $regex: search, $options: "i" } },
      ];
    }

    
    if (status) {
      filter.status = status;
    }

  
    const contacts = await ContactUs.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const totalContacts = await ContactUs.countDocuments(filter);

    return res.status(200).json({
      success: true,
      status: true,
      message: "All contact enquiries fetched successfully",
      contacts,
      pagination: {
        currentPage: pageNum,
        limit: limitNum,
        totalContacts,
        totalPages: Math.ceil(totalContacts / limitNum),
      },
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      status: false,
      message: "Something went wrong while fetching contact enquiries",
    });
  }
};




export const updateContactUs = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        status: false,
        message: "Status is required",
      });
    }

    if (!["pending", "contacted", "completed"].includes(status)) {
      return res.status(400).json({
        status: false,
        message: "Invalid status",
      });
    }

  
    const contact = await ContactUs.findById(id);

    if (!contact) {
      return res.status(404).json({
        status: false,
        message: "Contact enquiry not found",
      });
    }

   
    contact.status = status;

    await contact.save();

    return res.status(200).json({
      status: true,
      message: "Contact enquiry updated successfully",
      contact,
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      status: false,
      message: "Something went wrong while updating contact enquiry",
    });
  }
};