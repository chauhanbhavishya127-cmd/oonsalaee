
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/order", async(req,res)=>{

  const data = req.body;

  const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
      user:"oonsalaee@gmail.com",
      pass:"YOUR_GMAIL_APP_PASSWORD"
    }
  });

  const message = `
  New Order Received

  Customer: ${data.name}
  Email: ${data.email}
  Address: ${data.address}

  Total: ₹${data.total}
  `;

  await transporter.sendMail({
    from:"oonsalaee@gmail.com",
    to:"oonsalaee@gmail.com",
    subject:"New OON Salaee Order",
    text:message
  });

  res.send("Order received");
});

app.listen(5000, ()=>{
  console.log("Server running on port 5000");
});
