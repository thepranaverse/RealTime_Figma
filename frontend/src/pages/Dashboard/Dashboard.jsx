import { useState, useEffect } from "react";
import { Search, ChevronDown, Grid3X3, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock data for boards
const initialBoards = [
  {
    id: "1",
    title: "Mobile App Design",
    thumbnail:
      "https://images.unsplash.com/photo-1717323454555-f053c31ff4b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    lastModified: "2 hours ago",
    owner: "John Doe",
    createdAt: new Date("2024-12-15"),
  },
  {
    id: "2",
    title: "Brand Guidelines",
    thumbnail:
      "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    lastModified: "1 day ago",
    owner: "Sarah Smith",
    createdAt: new Date("2024-12-10"),
  },
  {
    id: "3",
    title: "Website Redesign",
    thumbnail:
      "https://images.unsplash.com/photo-1528262004378-a108d795029c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    lastModified: "3 days ago",
    owner: "Mike Johnson",
    createdAt: new Date("2024-12-05"),
  },
  {
    id: "4",
    title: "Dashboard UI Kit",
    thumbnail:
      "https://images.unsplash.com/photo-1763823332834-116f15317397?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    lastModified: "1 week ago",
    owner: "Emma Wilson",
    createdAt: new Date("2024-11-28"),
  },
];

export default function Dashboard() {
  const [boards, setBoards] = useState(initialBoards);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Filter and sort boards
  const filteredAndSortedBoards = boards
    .filter((board) =>
      board.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.title.localeCompare(b.title);
        case "dateCreated":
          return b.createdAt.getTime() - a.createdAt.getTime();
        case "recent":
        default:
          return 0;
      }
    });

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "auto";
  }, [sidebarOpen]);

  const handleCreateBoard = () => {
    navigate("/lobby");
  };

  const handleEdit = (id) => {
    const board = boards.find((b) => b.id === id);
    alert(`Editing "${board?.title}"`);
  };

  const handleDuplicate = (id) => {
    const board = boards.find((b) => b.id === id);
    if (board) {
      const duplicatedBoard = {
        ...board,
        id: Date.now().toString(),
        title: `${board.title} (Copy)`,
        lastModified: "Just now",
      };
      setBoards([duplicatedBoard, ...boards]);
      alert(`"${board.title}" duplicated!`);
    }
  };

  const handleDelete = (id) => {
    const board = boards.find((b) => b.id === id);
    setBoards(boards.filter((b) => b.id !== id));
    alert(`"${board?.title}" deleted`);
  };

  const handleShare = (id) => {
    const board = boards.find((b) => b.id === id);
    alert(`Share link copied for "${board?.title}"`);
  };

  const getSortLabel = () => {
    switch (sortBy) {
      case "name":
        return "Name";
      case "dateCreated":
        return "Date Created";
      case "recent":
      default:
        return "Recent";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      {/* <aside
        className={`
    fixed lg:static top-16 left-0
    h-[calc(100vh-64px)]
    w-64 bg-white border-r border-gray-200
    z-40 transform transition-transform duration-300
    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0
  `}
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Grid3X3 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">My Boards</h1>
          </div>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <button className="w-full text-left px-4 py-2 rounded-lg bg-purple-50 text-purple-600 font-medium">
                All Boards
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
                Recent
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
                Shared with me
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
                Starred
              </button>
            </li>
          </ul>
        </nav>
      </aside> */}

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${
          sidebarOpen ? "lg:pl-64" : "lg:pl-64"
        } lg:pl-64`}
      >
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-16 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              {/* Menu Button (Mobile) */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {sidebarOpen ? (
                  <X className="h-6 w-6 text-gray-600" />
                ) : (
                  <Menu className="h-6 w-6 text-gray-600" />
                )}
              </button>

              <div className="flex items-center gap-3 flex-1 max-w-2xl">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="search"
                    placeholder="Search boards..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-gray-800 font-medium border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div className="relative">
                  <button
                    onClick={() => setShowSortMenu(!showSortMenu)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-gray-400 hover:bg-gray-500 transition-colors min-w-[140px]"
                  >
                    Sort: {getSortLabel()}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  {showSortMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-400 rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                      <button
                        onClick={() => {
                          setSortBy("recent");
                          setShowSortMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-500 transition-colors"
                      >
                        Recent
                      </button>
                      <button
                        onClick={() => {
                          setSortBy("name");
                          setShowSortMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-500 transition-colors"
                      >
                        Name
                      </button>
                      <button
                        onClick={() => {
                          setSortBy("dateCreated");
                          setShowSortMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-500 transition-colors"
                      >
                        Date Created
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Board Grid */}
        <main className="px-6 py-8 min-h-[calc(100vh-64px)] bg-gray-50">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Create New Board Card */}
            <div
              onClick={handleCreateBoard}
              className="aspect-4/3 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                <span className="text-2xl text-purple-600">+</span>
              </div>
              <p className="text-gray-600 font-medium group-hover:text-purple-600">
                Create New Board
              </p>
            </div>

            {/* Board Cards */}
            {filteredAndSortedBoards.map((board) => (
              <div
                key={board.id}
                className="group cursor-pointer"
                onClick={() => handleEdit(board.id)}
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-200 mb-3 relative">
                  <img
                    src={board.thumbnail}
                    alt={board.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {board.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {board.lastModified} • {board.owner}
                  </p>
                </div>
                <div className="mt-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDuplicate(board.id);
                    }}
                    className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                  >
                    Duplicate
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare(board.id);
                    }}
                    className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                  >
                    Share
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(board.id);
                    }}
                    className="px-3 py-1 text-xs bg-red-100 hover:bg-red-200 text-red-600 rounded transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* No results state */}
          {boards.length > 0 && filteredAndSortedBoards.length === 0 && (
            <div className="text-center py-20">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No boards found
              </h3>
              <p className="text-gray-500">Try adjusting your search query</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
