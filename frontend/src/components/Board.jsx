import { useEffect } from "react";
import socket from "../socket";
import WhiteboardCanvas from "./WhiteboardCanvas";
import { useParams } from "react-router-dom";

const Board = () => {
  const { id: boardId } = useParams();

  useEffect(() => {
    socket.emit("join-board", boardId);

    return () => {
      socket.disconnect();
    };
  }, [boardId]);

  return <WhiteboardCanvas />;
};

export default Board;
