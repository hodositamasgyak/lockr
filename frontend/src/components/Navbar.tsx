import "./Navbar.css";


type NavbarProps = {
    activePage: string;
    setActivePage: (page: string) => void;
};

function Navbar({ activePage, setActivePage }: NavbarProps) {
    return (
        <nav className="navbar">
            <h2 className="logo">LOCKR.</h2>

            <div className="nav-links">
                <button
                    className={activePage === "dashboard" ? "active" : ""}
                    onClick={() => setActivePage("dashboard")}
                >
                    Dashboard
                </button>

                <button
                    className={activePage === "wardrobe" ? "active" : ""}
                    onClick={() => setActivePage("wardrobe")}
                >
                    My Wardrobe
                </button>

                <button
                    className={activePage === "outfits" ? "active" : ""}
                    onClick={() => setActivePage("outfits")}
                >
                    Outfits
                </button>

                <button
                    className={activePage === "generator" ? "active" : ""}
                    onClick={() => setActivePage("generator")}
                >
                    Outfit Generator
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
