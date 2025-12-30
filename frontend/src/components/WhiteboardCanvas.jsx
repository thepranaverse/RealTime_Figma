// Responsibilities :- Create Fabric canvas, Resize with window, Handle drawing mode, Handle tool options
import { useEffect, useRef, useState, useContext } from "react";
import { fabric } from "fabric";
import { io } from "socket.io-client";
import "../styles/whiteboard.css";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../contexts/authStore";
import { v4 as uuidv4 } from "uuid";

const WhiteboardCanvas = () => {
  const { boardId } = useParams();

  if (!boardId) {
    return <div>Invalid board ID</div>;
  }

  const { user } = useContext(AuthContext);
  const fabricRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const socketRef = useRef(null);
  const objectVersions = useRef({}); // Track versions: { objectId: { version, timestamp } }

  const [color, setColor] = useState("#e91e63");
  const [brushSize, setBrushSize] = useState(4);
  const [tool, setTool] = useState("draw");
  const [remoteCursors, setRemoteCursors] = useState({});
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const username = user?.username || user?.name || "Guest";

  // Helper function for random colors
  const randomColor = () => {
    const colors = ["#e91e63", "#9c27b0", "#3f51b5", "#00bcd4", "#4caf50"];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // CRDT: Check if incoming update should be applied
  const shouldApplyUpdate = (objectId, incomingVersion, incomingTimestamp) => {
    const localVersion = objectVersions.current[objectId];

    if (!localVersion) {
      return true; // New object, always apply
    }

    if (incomingVersion > localVersion.version) {
      return true; // Newer version wins
    }

    if (incomingVersion === localVersion.version) {
      // Same version, use timestamp as tiebreaker
      return incomingTimestamp > localVersion.timestamp;
    }

    return false; // Older version, ignore
  };

  // CRDT: Update local version tracker
  const updateVersionTracker = (objectId, version, timestamp) => {
    objectVersions.current[objectId] = {
      version,
      timestamp,
    };
  };

  useEffect(() => {
    // Initialize Socket Connection
    const socket = io("http://localhost:4000"); // Update with your server URL
    socketRef.current = socket;

    // Join the board room
    socket.emit("join-board", boardId);

    // Initialize Canvas
    const canvas = new fabric.Canvas("whiteboard", {
      isDrawingMode: true,
      selection: true,
      backgroundColor: "#ffffff",
    });

    fabricRef.current = canvas;

    // Set initial brush properties
    canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
    canvas.freeDrawingBrush.color = color;
    canvas.freeDrawingBrush.width = brushSize;

    // User metadata
    const userMeta = {
      color: randomColor(),
      initials: username ? username.slice(0, 2).toUpperCase() : "??",
    };

    // Canvas resize handler
    const resize = () => {
      const container = canvasContainerRef.current;
      if (container) {
        const width = container.clientWidth - 40;
        const height = container.clientHeight - 40;
        canvas.setWidth(width);
        canvas.setHeight(height);
        canvas.renderAll();
      }
    };

    resize();
    window.addEventListener("resize", resize);

    // === OUTGOING EVENTS (Local → Server) ===

    // When local user draws something
    canvas.on("path:created", (e) => {
      if (!e.path) return;

      // Generate CRDT metadata
      const objectId = uuidv4();
      const timestamp = Date.now();
      const version = 1;

      const object = e.path.toObject();
      object.id = objectId;
      object.version = version;
      object.timestamp = timestamp;
      object.lastModifiedBy = user?.id || socket.id;

      // Store version locally on the canvas object
      e.path.id = objectId;
      e.path.version = version;
      e.path.timestamp = timestamp;

      // Track version in ref
      updateVersionTracker(objectId, version, timestamp);

      socket.emit("object-added", {
        boardId,
        object,
      });
    });

    // When local user modifies an object
    canvas.on("object:modified", (e) => {
      if (!e.target || e.target.__isRemote) return;

      const objectId = e.target.id || uuidv4();
      const currentVersion = e.target.version || 0;
      const newVersion = currentVersion + 1; // Increment version
      const timestamp = Date.now();

      const object = e.target.toObject();
      object.id = objectId;
      object.version = newVersion;
      object.timestamp = timestamp;
      object.lastModifiedBy = user?.id || socket.id;

      // Update local tracking
      e.target.id = objectId;
      e.target.version = newVersion;
      e.target.timestamp = timestamp;
      e.target.__isRemote = false; // Reset flag

      updateVersionTracker(objectId, newVersion, timestamp);

      socket.emit("object-modified", {
        boardId,
        object,
      });
    });

    // Mouse move for cursor tracking
    const handleMouseMove = (e) => {
      const canvasElement = canvas.upperCanvasEl;
      const rect = canvasElement?.getBoundingClientRect();
      if (!rect) return;

      socket.emit("cursor-move", {
        boardId,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        ...userMeta,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // === INCOMING EVENTS (Server → Local) ===

    // When remote user adds an object
    socket.on("object-added", (incomingObject) => {
      // CRDT: Check if we should apply this update
      if (
        !shouldApplyUpdate(
          incomingObject.id,
          incomingObject.version,
          incomingObject.timestamp
        )
      ) {
        console.log("Ignoring outdated object-added:", incomingObject.id);
        return;
      }

      fabric.util.enlivenObjects([incomingObject], (objects) => {
        objects.forEach((obj) => {
          obj.__isRemote = true;
          obj.id = incomingObject.id;
          obj.version = incomingObject.version;
          obj.timestamp = incomingObject.timestamp;

          // Update version tracker
          updateVersionTracker(
            incomingObject.id,
            incomingObject.version,
            incomingObject.timestamp
          );

          canvas.add(obj);
        });
        canvas.renderAll();
      });
    });

    // When remote user modifies an object
    socket.on("object-modified", ({ object }) => {
      // CRDT: Check if we should apply this update
      if (
        !shouldApplyUpdate(
          incomingObject.id,
          incomingObject.version,
          incomingObject.timestamp
        )
      ) {
        console.log("Ignoring outdated object-modified:", {
          id: incomingObject.id,
          incomingVersion: incomingObject.version,
          localVersion: objectVersions.current[incomingObject.id]?.version,
        });
        return;
      }

      const target = canvas
        .getObjects()
        .find((obj) => obj.id === incomingObject.id);

      if (!target) {
        console.warn("Object not found for modification:", incomingObject.id);
        return;
      }

      // Apply update
      target.set(incomingObject);
      target.__isRemote = true;
      target.version = incomingObject.version;
      target.timestamp = incomingObject.timestamp;

      // Update version tracker
      updateVersionTracker(
        incomingObject.id,
        incomingObject.version,
        incomingObject.timestamp
      );

      canvas.renderAll();
    });

    // When remote user moves cursor
    socket.on("cursor-move", ({ socketId, x, y, color, initials }) => {
      setRemoteCursors((prev) => ({
        ...prev,
        [socketId]: { x, y, color, initials },
      }));
    });

    // Receive canvas state on join/reconnect
    socket.on("canvas-state", (objects) => {
      console.log(`Received ${objects.length} objects from server`);

      if (objects.length === 0) return;

      fabric.util.enlivenObjects(objects, (enlivenedObjects) => {
        enlivenedObjects.forEach((obj, index) => {
          const originalObject = objects[index];

          obj.__isRemote = true;
          obj.id = originalObject.id;
          obj.version = originalObject.version;
          obj.timestamp = originalObject.timestamp;

          // Update version tracker
          updateVersionTracker(
            originalObject.id,
            originalObject.version,
            originalObject.timestamp
          );

          canvas.add(obj);
        });
        canvas.renderAll();
      });
    });

    // When remote user clears canvas
    socket.on("canvas-cleared", () => {
      canvas.clear();
      canvas.backgroundColor = "#ffffff";
      objectVersions.current = {};
      canvas.renderAll();
    });

    socket.on("object-removed", ({ objectId }) => {
      const target = canvas.getObjects().find((obj) => obj.id === objectId);
      if (target) {
        canvas.remove(target);
        canvas.renderAll();
        saveHistory();
      }
    });

    // Cleanup
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.dispose();
      socket.disconnect();
    };
  }, [boardId, username]); // Re-run if boardId or username changes

  // Update brush settings when tool/color/size changes
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    canvas.isDrawingMode = tool === "draw";

    if (canvas.freeDrawingBrush) {
      canvas.freeDrawingBrush.color = color;
      canvas.freeDrawingBrush.width = brushSize;
    }
  }, [tool, color, brushSize]);

  const clearCanvas = () => {
    const canvas = fabricRef.current;
    if (canvas) {
      canvas.clear();
      canvas.backgroundColor = "#ffffff";
      objectVersions.current = {}; // Reset version tracking
      canvas.renderAll();

      if (socketRef.current) {
        socketRef.current.emit("canvas-cleared", { boardId });
      }
    }
  };
  // Show board info & share link
  const shareableLink = `${window.location.origin}/board/${boardId}`;

  const copyLink = () => {
    navigator.clipboard
      .writeText(shareableLink)
      .then(() => {
        toast.success("Link copied to clipboard!");
      })
      .catch((err) => {
        toast.error("Failed to copy link");
        console.error("Copy failed:", err);
      });
  };

  return (
    <div className="whiteboard-container mt-15">
      {/* Left Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header flex justify-between items-center">
          <h3>Tools</h3>
          <button onClick={copyLink} className="share-btn">
            <span className="bg-linear-to-r from-purple-600 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105 active:scale-95 p-1.5 pl-1 pr-3.">
              🔗 Share Board
            </span>
          </button>
        </div>

        {/* Tool Selection */}
        <div className="tool-section">
          <label className="tool-label">Drawing Mode</label>
          <div className="tool-buttons">
            <button
              className={`tool-btn ${tool === "draw" ? "active" : ""}`}
              onClick={() => setTool("draw")}
            >
              <span className="tool-icon">✏️</span>
              <span>Draw</span>
            </button>
            <button
              className={`tool-btn ${tool === "select" ? "active" : ""}`}
              onClick={() => setTool("select")}
            >
              <span className="tool-icon">🖱️</span>
              <span>Select</span>
            </button>
          </div>
        </div>

        {/* Color Picker */}
        <div className="tool-section">
          <label className="tool-label">Color</label>
          <div className="color-picker-wrapper">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="color-picker"
            />
            <span className="color-value">{color}</span>
          </div>
        </div>

        {/* Brush Size */}
        <div className="tool-section">
          <label className="tool-label">Brush Size</label>
          <div className="brush-size-control">
            <input
              type="range"
              min="1"
              max="50"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="brush-slider"
            />
            <span className="brush-value">{brushSize}px</span>
          </div>
        </div>

        {/* Clear Button */}
        <div className="tool-section">
          <button onClick={clearCanvas} className="clear-btn">
            🗑️ Clear Canvas
          </button>
        </div>
      </aside>

      {/* Canvas Area */}
      <main className="canvas-main">
        <div ref={canvasContainerRef} className="canvas-wrapper">
          <canvas id="whiteboard" />

          {/* Remote Cursors */}
          {Object.entries(remoteCursors).map(([socketId, cursor]) => (
            <div
              key={socketId}
              className="remote-cursor"
              style={{
                left: cursor.x,
                top: cursor.y,
                borderColor: cursor.color,
                position: "absolute",
                pointerEvents: "none",
              }}
            >
              {cursor.initials}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default WhiteboardCanvas;
