import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import profileModel from "./profileModel.js";

const app = express();
app.use(express.json());
app.use(cors());

const port = 4000;

mongoose
  .connect("mongodb://localhost:27017/practice")
  .then(() => {
    console.log("DB connected successfully !!");
  })
  .catch(() => {
    console.log("Error connecting DB...");
  });

const addProfile = async (req, res) => {
  try {
    const { id, name } = req.body;

    const profile = await profileModel.findById(id);

    if (!profile) {
      const newProfile = new profileModel({
        _id: id,
        name: name,
      });

      await newProfile.save();
      res.json({ success: true, message: "Profile Created..." });
    } else {
      throw new Error("Profile already exists...");
    }
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

const getProfiles = async (req, res) => {
  try {
    const allProfiles = await profileModel.find();
    res.json({ success: true, data: allProfiles });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { id, updateName } = req.body;

    const profile = await profileModel.findById(id);

    if (!profile) {
      res.json({ success: false, message: "Profile doesn't exist..." });
    }

    
    await profileModel.findByIdAndUpdate(id, {
      name: updateName,
    });

    res.json({ success: true, message: "Profile Updated" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

app.post("/addProfile", addProfile);
app.get("/getProfiles", getProfiles);
app.post("/updateProfile", updateProfile);

app.listen(port, (error) => {
  if (!error) {
    console.log(`Server started on: http://localhost:${port}`);
  } else {
    console.log("Error starting Server...");
  }
});
