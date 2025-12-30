import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";
import "./../styles/BoardLobby.css";
const BoardLobby = () => {
  const [boardId, setBoardId] = useState("");
  const navigate = useNavigate();

  const createBoard = () => {
    navigate(`/board/${uuidv4()}`);
  };

  const joinBoard = () => {
    if (boardId.trim()) {
      navigate(`/board/${boardId}`);
    }
  };

  return (
    <div className="lobby-page">
      <div className="lobby-container">
        <div className="lobby-header">
          <div className="lobby-branding">
            <div className="lobby-icon">F</div>
            <h1 className="lobby-title">Figma-Lite</h1>
          </div>
          <p className="lobby-description">
            The collaborative whiteboard that brings teams together to create
            amazing things.
          </p>
        </div>

        <button className="create-board-btn" onClick={createBoard}>
          🎨 Create New Board
        </button>

        <div className="divider">
          <div className="divider-line" />
          <span className="divider-text">OR</span>
          <div className="divider-line" />
        </div>

        <div className="join-section">
          <label className="join-label">JOIN EXISTING BOARD</label>

          <div className="join-inputs">
            <input
              className="board-id-input"
              placeholder="Enter Board ID"
              value={boardId}
              onChange={(e) => setBoardId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && joinBoard()}
            />

            <button
              className="join-board-btn"
              disabled={!boardId.trim()}
              onClick={joinBoard}
            >
              Join Board
            </button>
          </div>
        </div>

        <div className="info-card">
          <div className="info-content">
            <span className="info-icon">💡</span>
            <div>
              <h3 className="info-title">Quick Tip</h3>
              <p className="info-text">
                Create a new board to get a unique Board ID that you can share
                with your team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardLobby;
