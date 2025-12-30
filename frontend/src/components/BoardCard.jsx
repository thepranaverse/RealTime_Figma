// Purpose : Represents ONE board in the dashboard grid.
import React from "react";

const BoardCard = ({ board, onOpen }) => {
  return (
    <div
      onClick={() => onOpen(board._id)}
      style={{
        border: "1px solid #ddd",
        padding: "16px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      <h3>{board.title}</h3>
      <p>{board.description || "No description"}</p>
      <small>Last modified: {new Date(board.updatedAt).toLocaleString()}</small>
    </div>
  );
};

export default BoardCard;
