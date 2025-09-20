import express from "express";
import mongoose from "mongoose";
import { userModel } from "./Model/userSchema.js";
import cors from "cors";

const app = express();
const port = 7000;
app.use(express.json());
app.use(cors());

const MONGOSE_URI = `mongodb+srv://learningbase:learningbase@cluster0.5ut0xub.mongodb.net/`;

mongoose
  .connect(MONGOSE_URI)
  .then((res) => {
    console.log("Mongoose Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/api/gettodo", async (req, res) => {
  const getData = await userModel.find();

  res.status(200).json({
    message: "Got User",
    getData,
  });
});

app.post("/api/createtodo", async (req, res) => {
  const { usertodo } = req.body;

  if (!usertodo) {
    res.status(404).json({
      message: "Riquired Field",
    });
  }

  const userTodo = {
    usertodo,
  };

  const createUser = await userModel.create(userTodo);
  console.log(createUser);
  res.status(200).json({
    message: "Todo Created",
  });
});

app.put("/api/updatetodo", async (req, res) => {
  const body = req.body;

  const updtaeData = await userModel.findById("68cd59f64bc715dac945118a", body);

  res.json({
    message: "Updated User",
    updtaeData,
  });
});

app.delete("/api/deletetodo/:id", async (req, res) => {
  const params = req.params.id;

  const deletUSer = await userModel.findByIdAndDelete(params);
  res.json({
    message: "Deleted User",
  });
});

app.get("/", (req, res) => {
  res.json({
    message: "Server Up",
    status: false,
  });
});

app.listen(port, () => {
  console.log("Server is live");
});
