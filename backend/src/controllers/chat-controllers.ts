import { NextFunction, Request, Response } from "express";
import User from "../models/User.js";
import { configureGemini } from "../config/gemini-config.js";
import { getErrorMessage } from "../utils/error-utils.js";


export const generateChatCompletion = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { message } = req.body;

  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user)
      return res
        .status(401)
        .json({ message: "User not registered OR Token malfunctioned" });
    // grab chats of user
    const chats = user.chats.map(({ role, content }) => ({
      role: role === "assistant" ? "model" : "user",
      parts: [{ text: content }],
    }));
    chats.push({ role: "user", parts: [{ text: message }] });
    user.chats.push({ content: message, role: "user" });

    const gemini = configureGemini();
    const chatResponse = await gemini.models.generateContent({
      model: "gemini-3.6-flash",
      contents: chats,
    });
    const responseText = chatResponse.text;

    if (!responseText) {
      throw new Error("Gemini returned an empty response");
    }

    user.chats.push({ content: responseText, role: "assistant" });
    await user.save();
    return res.status(200).json({ chats: user.chats });
  } 
  catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const sendChatsToUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    //user token check
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).send("User not registered OR Token malfunctioned");
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn't match");
    }
    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (error) {
    console.log(error);
    return res
      .status(200)
      .json({ message: "ERROR", cause: getErrorMessage(error) });
  }
};


export const deleteChats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    //user token check
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).send("User not registered OR Token malfunctioned");
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn't match");
    }
    //@ts-ignore
    user.chats = [];
    await user.save();
    return res.status(200).json({ message: "OK" });
  } catch (error) {
    // console.log(error);
    return res
      .status(200)
      .json({ message: "ERROR", cause: getErrorMessage(error) });
  }
};
