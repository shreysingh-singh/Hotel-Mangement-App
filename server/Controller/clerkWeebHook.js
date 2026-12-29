import { Webhook } from "svix";
import User from "../models/UserModel.js";

const clerkWebHook = async (req, res) => {
  try {
    // Create Svix instance
    const webhook = new Webhook(process.env.CLERK_WEBHOOK_SECRET_KEY);

    // Get Svix headers
    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // Verify webhook using the original raw request body
    const payload = req.body.toString("utf8");

    const { data, type } = webhook.verify(payload, headers);

    // Prepare user data
    const userData = {
      _id: data.id,
      email: data.email_addresses?.[0]?.email_address || "",
      username: [data.first_name, data.last_name].filter(Boolean).join(" "),
      image: data.image_url,
    };

    // Handle different Clerk events
    switch (type) {
      case "user.created": {
        await User.create(userData);
        break;
      }

      case "user.updated": {
        await User.findByIdAndUpdate(data.id, userData, {
          new: true,
          runValidators: true,
        });
        break;
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        break;
      }

      default: {
        console.log(`Unhandled Clerk webhook event: ${type}`);
        break;
      }
    }

    return res.status(200).json({
      success: true,
      message: "Webhook received successfully",
    });
  } catch (error) {
    console.error("Clerk Webhook Error:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export default clerkWebHook;
