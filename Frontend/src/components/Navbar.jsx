import { NavLink, Link } from "react-router-dom";
import "../styles/Navbar.css";
import { useContext } from "react";
import { usercontext } from "../context/user-context";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

export const Navbar = () => {
  const { user, setUser } = useContext(usercontext);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser({ name: "", email: "" });
  };

  return (
    <>
      <header>
        <div className="navbar">
          <div className="container nav">
            <nav>
              <ul>
                <li>
                  <NavLink to="/" activeClassName="active" exact>
                    Trang Chủ
                  </NavLink>
                </li>

                {user.name && (
                  <>
                    <li>
                      <NavLink
                        to="/yourclassroom"
                        activeClassName="active"
                        exact
                      >
                        Lớp Học Của Bạn
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/createclassroom"
                        activeClassName="active"
                        exact
                      >
                        Tạo Lớp Học
                      </NavLink>
                    </li>
                  </>
                )}

                {!user.name ? (
                  <>
                    <li>
                      <NavLink to="/login" activeClassName="active" exact>
                        Đăng Nhập
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/register" activeClassName="active" exact>
                        Đăng Ký
                      </NavLink>
                    </li>
                  </>
                ) : (
                  <li>
                    <Link to="/" onClick={handleLogout}>
                      Đăng Xuất
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
            <div className="text-white">
              {user.name ? (
                <Link to="/" className="username">
                  <div>
                    <FontAwesomeIcon icon={faUser} style={{ color: "white" }} />
                    &nbsp;&nbsp;
                    {user.name}
                  </div>
                </Link>
              ) : (
                <Link to="/">Hệ Thống Điểm Danh Thông Minh</Link>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
