// Purpose : Create a new board
import { useState } from "react";

const CreateBoardModal = ({ isOpen, onClose, onCreate }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!title.trim()) return alert("Title required");
    onCreate({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Create New Board</h2>

        <input
          placeholder="Board title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div>
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit}>Create</button>
        </div>
      </div>
    </div>
  );
};

export default CreateBoardModal;
