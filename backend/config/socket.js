import { Server } from "socket.io";

const setupSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*", // Update this to your frontend URL in production
      methods: ["GET", "POST"],
    },
  });

  // User Action → Socket Event → Other Users Update UI
  // (e.g., Draw line → object-added → everyone sees line
  //        Move cursor → cursor-move → everyone sees cursor)

  // In-memory storage for board states (CRDT version tracking)
  const boardStates = new Map();
  // Structure: Map<boardId, Map<objectId, { object, version, timestamp }>>

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Join a specific board room
    socket.on("join-board", (boardId) => {
      socket.join(`board:${boardId}`);
      console.log(`Socket ${socket.id} joined board: ${boardId}`);

      // Notify others that a new user joined
      socket.to(`board:${boardId}`).emit("user-joined", {
        socketId: socket.id,
      });
    });

    // When a user draws something new
    socket.on("object-added", ({ boardId, object }) => {
      console.log(`Object added to board ${boardId}:`, object.id);

      const boardState = boardStates.get(boardId);
      if (boardState) {
        // Store object in server state with CRDT metadata
        boardState.set(object.id, {
          object,
          version: object.version,
          timestamp: object.timestamp,
        });
        console.log(`💾 Stored object ${object.id} (v${object.version})`);
      }

      // Broadcast to everyone in the room EXCEPT sender
      socket.to(`board:${boardId}`).emit("object-added", object);
    });

    // When a user modifies an existing object
    socket.on("object-modified", ({ boardId, object }) => {
      console.log(`Object modified on board ${boardId}:`, object.id);

      const boardState = boardStates.get(boardId);
      if (!boardState) {
        console.warn(`Board state not found: ${boardId}`);
        return;
      }

      const existingObject = boardState.get(object.id);

      // CRDT: Only update if incoming version is newer
      if (
        !existingObject ||
        object.version > existingObject.version ||
        (object.version === existingObject.version &&
          object.timestamp > existingObject.timestamp)
      ) {
        // Update is valid - store it
        boardState.set(object.id, {
          object,
          version: object.version,
          timestamp: object.timestamp,
        });

        console.log(`Updated object ${object.id} to v${object.version}`);

        // Broadcast the update
        socket.to(`board:${boardId}`).emit("object-modified", { object });
      } else {
        // Conflict - incoming version is older
        console.log(`Rejected outdated update for ${object.id}:`, {
          incomingVersion: object.version,
          storedVersion: existingObject.version,
          incomingTimestamp: object.timestamp,
          storedTimestamp: existingObject.timestamp,
        });

        // Send current version back to sender to sync
        socket.emit("object-sync", {
          object: existingObject.object,
        });
      }
    });

    // When a user removes an object
    socket.on("object-removed", ({ boardId, objectId }) => {
      console.log(`Object removed from board ${boardId}:`, objectId);

      const boardState = boardStates.get(boardId);
      if (boardState) {
        boardState.delete(objectId);
        console.log(`Deleted object ${objectId} from server state`);
      }

      socket.to(`board:${boardId}`).emit("object-removed", { objectId });
    });

    // Track cursor movements
    socket.on("cursor-move", ({ boardId, x, y, color, initials }) => {
      // Broadcast cursor position to others
      socket.to(`board:${boardId}`).emit("cursor-move", {
        socketId: socket.id,
        x,
        y,
        color,
        initials,
      });
    });

    // Clear canvas for all users
    socket.on("canvas-cleared", ({ boardId }) => {
      console.log(`Canvas cleared on board ${boardId}`);

      const boardState = boardStates.get(boardId);
      if (boardState) {
        boardState.clear(); // Clear all objects from server state
        console.log(`Cleared all objects from board ${boardId} state`);
      }

      socket.to(`board:${boardId}`).emit("canvas-cleared");
    });

    // Request current canvas state (for reconnection/refresh)
    socket.on("request-canvas-state", (boardId) => {
      console.log(`Canvas state requested for board ${boardId}`);

      const boardState = boardStates.get(boardId);
      if (boardState && boardState.size > 0) {
        const objects = Array.from(boardState.values()).map(
          (item) => item.object
        );
        socket.emit("canvas-state", objects);
        console.log(`Sent ${objects.length} objects to ${socket.id}`);
      } else {
        socket.emit("canvas-state", []);
        console.log(`No objects to send for board ${boardId}`);
      }
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });

  return io;
};

export default setupSocket;
