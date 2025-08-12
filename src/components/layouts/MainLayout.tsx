import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { mainLayoutClasses } from "./MainLayoutStyles";
import { ToastContainer } from "react-toastify";

export default function MainLayout() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const menuItems = [
        { label: "Simple Todo", path: "/" },
        { label: "Todo & Context", path: "/todo-context" },
        { label: "Todo & Redux", path: "/todo-redux" }, // Example future page
    ];

    const classes = mainLayoutClasses({ isOpen })

    return (
        <div className="flex min-h-screen ">
            {/* Sidebar */}
            <div
                className={classes.sideBarContainer}
            >
                <div className="p-4 text-lg font-bold border-b text-center">Todo App</div>
                <nav className="p-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`block px-3 py-2 rounded hover:bg-gray-200 ${location.pathname === item.path ? "bg-gray-200 font-semibold" : ""
                                }`}
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Mobile toggle button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={classes.mobileToggleButton}
            >
                {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>

            {/* Main content */}
            <div className={classes.outletContainer}>
                <Outlet />
            </div>
            <ToastContainer />
        </div>
    );
}
