import { Router } from "express";
import express from "express";
import {
  allBoards,
  singleBoard,
  createBoard,
  updateBoard,
  deleteBoard,
} from "../controllers/boardController.js";

const boardRouter = express.Router();

boardRouter.get("/boards", allBoards);
boardRouter.get("/boards/:id", singleBoard);
boardRouter.post("/new", createBoard);
boardRouter.put("/boards/:id", updateBoard);
boardRouter.put("/boards/:id", deleteBoard);

export default boardRouter;
