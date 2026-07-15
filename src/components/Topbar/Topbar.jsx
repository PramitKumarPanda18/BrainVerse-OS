import "./Topbar.css";

import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

function Topbar() {

  return (

    <header className="topbar">

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search..."
        />

      </div>

      <div className="topbar-right">

        <FaBell className="topbar-icon" />

        <FaUserCircle className="profile-icon" />

      </div>

    </header>

  );

}

export default Topbar;