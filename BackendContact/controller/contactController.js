const Contact = require("../model/contact");
const {sendConfirmationMail} = require("../config/mail")

const handleContact =async(req, res)=>{

try{
    const { name, email, message } = req.body;
    if (!name || !email || !message){
    
    return res.status(400).json({ error: "All fields are required" });
    }
    const newContact = new Contact({ name, email, message });
    await newContact.save();

    await sendConfirmationMail(name, email, message);
    res.status(200).json({ success: true, message: "Message saved & confirmation email sent" });
  } 
catch (error) {
    console.error("Error handling contact:", error);
res.status(500).json({ error: "Server error" });
  }
};

module.exports = {handleContact};
