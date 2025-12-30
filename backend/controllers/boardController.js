import express from "express";
import boardModel from "../models/boardModel.js";

const allBoards = async (req, res) => {
  try {
    const board = await boardModel.find({ owner: req.user._id });
    res.json({ success: true, data: board });
  } catch (error) {
    console.log(error);
    res.send(error);
  }
};

const singleBoard = async (req, res) => {
  try {
    const board = await boardModel.findById(req.params.id);

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }
    const isOwner = board.owner.toString() === req.user._id.toString();
    const isCollaborator = board.collaborators.some(
      (c) => c.user._id.toString() === req.userId
    );

    if (!isOwner && !isCollaborator && !board.isPublic) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }
 
    res.json({
      success: true,
      data: board,
    });
  } catch (error) {
    console.log(error);
    res.send(error);
  }
};

const createBoard = async (req, res) => {
  try {
    const { title, description, isPublic } = req.body;

    const board = await boardModel.create({
      title: title || "Untitled Board",
      description,
      owner: req.user._id,
      isPublic: isPublic || false,
      elements: [],
    });

    const populatedBoard = await boardModel.findById(board._id);

    res.status(201).json({
      success: true,
      data: populatedBoard,
    });
  } catch (error) {
    console.log(error);
    res.send(error);
  }
};

const updateBoard = async (req, res) => {
  try {
    const board = await boardModel.findById(req.params.id);

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    if (board.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied! Only owner can update board settings",
      });
    }

    const { title, description, isPublic, elements } = req.body;

    if (title) board.title = title;
    if (description !== undefined) board.description = description;
    if (isPublic !== undefined) board.isPublic = isPublic;
    if (elements) {
      board.elements = elements;
    }

    await board.save();

    const updatedBoard = await boardModel.findById(board._id);

    res.json({
      success: true,
      data: updatedBoard,
    });
  } catch (error) {
    console.log(error);
    res.send(error);
  }
};

const deleteBoard = async (req, res) => {
  try {
    const board = await boardModel.findById(req.params.id);

    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    if (board.owner.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Access denied! Only owner can delete board",
      });
    }

    await boardModel.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Board deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.send(error);
  }
};

export { allBoards, singleBoard, createBoard, updateBoard, deleteBoard };
