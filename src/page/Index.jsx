import React from "react";
import { Link } from "react-router-dom";

// import ing from "/assets/images/landing/";/
// import "./index.html";
function Index() {
  return (
    <div className="nk-body bg-lighter npc-general has-sidebar">
      <div className="nk-app-root">
        <div className="nk-main">
          <div
            className="nk-sidebar nk-sidebar-fixed"
            data-content="sidebarMenu"
          >
            <div className="nk-sidebar-element nk-sidebar-head">
              <div className="nk-sidebar-brand">
                <a
                  href="https://dashlite.net/demo2/index.html"
                  className="logo-link nk-sidebar-logo"
                >
                  <img
                    className="logo-light logo-img"
                    src="../assets/images/logo.png"
                    // src={ing}
                    srcset="/asstes/demo2/images/logo2x.png 2x"
                    alt="logo"
                  />
                  <img
                    className="logo-dark logo-img"
                    src="../assets/images/logo-dark.png"
                    srcset="/aasets/demo2/images/logo-dark2x.png 2x"
                    alt="logo-dark"
                  />
                  <img
                    className="logo-small logo-img logo-img-small"
                    src="../assets/images/logo-small.png"
                    srcset="/assets/demo2/images/logo-small2x.png 2x"
                    alt="logo-small"
                  />
                </a>
              </div>
              <div className="nk-menu-trigger me-n2">
                <a
                  href="#"
                  className="nk-nav-toggle nk-quick-nav-icon d-xl-none"
                  data-target="sidebarMenu"
                >
                  <em className="icon ni ni-arrow-left"></em>
                </a>
                <a
                  href="#"
                  className="nk-nav-compact nk-quick-nav-icon d-none d-xl-inline-flex"
                  data-target="sidebarMenu"
                >
                  <em className="icon ni ni-menu"></em>
                </a>
              </div>
            </div>
            <div className="nk-sidebar-element">
              <div className="nk-sidebar-content">
                <div className="nk-sidebar-menu" data-simplebar>
                  <ul className="nk-menu">
                    <li className="nk-menu-item">
                      <Link to={"/dashbord"} className="nk-menu-link">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-dashboard-fill"></em>
                        </span>
                        <span className="nk-menu-text">Dashboard</span>
                      </Link>
                    </li>
                    <li className="nk-menu-item has-sub">
                      <a href="#" className="nk-menu-link nk-menu-toggle">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-book-fill"></em>
                        </span>
                        <span className="nk-menu-text">Courses</span>
                      </a>
                      <ul className="nk-menu-sub">
                        <li className="nk-menu-item">
                          <Link to={"/catogories"} className="nk-menu-link">
                            <span className="nk-menu-text">Catagories</span>
                          </Link>
                        </li>
                        <li className="nk-menu-item">
                          <Link to={"/course_list"} className="nk-menu-link">
                            <span className="nk-menu-text">Course List</span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="nk-menu-item has-sub">
                      <a href="#" className="nk-menu-link nk-menu-toggle">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-user-fill"></em>
                        </span>
                        <span className="nk-menu-text">Instructors</span>
                      </a>
                      <ul className="nk-menu-sub">
                        <li className="nk-menu-item">
                          <Link
                            // href="instructor-dashborad.html"
                            to={"/instructor_overview"}
                            className="nk-menu-link"
                          >
                            <span className="nk-menu-text">
                              Instructor Overview
                            </span>
                          </Link>
                        </li>
                        <li className="nk-menu-item">
                          <Link
                            // href="instructor-list.html"
                            to={"/intructor_list"}
                            className="nk-menu-link"
                          >
                            <span className="nk-menu-text">
                              Instructor List
                            </span>
                          </Link>
                        </li>
                        <li className="nk-menu-item">
                          <Link
                            // href="instructor-details.html"
                            to={"/intructor_detail"}
                            className="nk-menu-link"
                          >
                            <span className="nk-menu-text">
                              Instructor Details
                            </span>
                          </Link>
                        </li>
                        <li className="nk-menu-item">
                          <Link
                            // href="instructor-payment.html"
                            to={"/instructor_payment"}
                            className="nk-menu-link"
                          >
                            <span className="nk-menu-text">
                              Instructor Payment
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="nk-menu-item">
                      <Link to={"/student"} className="nk-menu-link">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-users-fill"></em>
                        </span>
                        <span className="nk-menu-text">Students</span>
                      </Link>
                    </li>
                    <li className="nk-menu-item has-sub">
                      <a href="#" className="nk-menu-link nk-menu-toggle">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-property-add"></em>
                        </span>
                        <span className="nk-menu-text">Enrolment</span>
                      </a>
                      <ul className="nk-menu-sub">
                        <li className="nk-menu-item">
                          <Link
                            // href="enroll-history.html"
                            to={"/enroll_hist"}
                            className="nk-menu-link"
                          >
                            <span className="nk-menu-text">Enroll History</span>
                          </Link>
                        </li>
                        <li className="nk-menu-item">
                          <Link
                            // href="enroll-student.html"
                            to={"/enroll_student"}
                            className="nk-menu-link"
                          >
                            <span className="nk-menu-text">
                              Enroll a Student
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="nk-menu-item">
                      <Link to={"/messages"} className="nk-menu-link">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-chat-fill"></em>
                        </span>
                        <span className="nk-menu-text">Messages</span>
                      </Link>
                    </li>
                    <li className="nk-menu-item">
                      <Link to={"/admin_profile"} className="nk-menu-link">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-account-setting-fill"></em>
                        </span>
                        <span className="nk-menu-text">Admin profile</span>
                      </Link>
                    </li>
                    <li className="nk-menu-item has-sub">
                      <a href="#" className="nk-menu-link nk-menu-toggle">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-file-docs"></em>
                        </span>
                        <span className="nk-menu-text">Invoice</span>
                      </a>
                      <ul className="nk-menu-sub">
                        <li className="nk-menu-item">
                          <Link
                            // href="student-invoice-list.html"
                            to={"/invoic_list"}
                            className="nk-menu-link"
                          >
                            <span className="nk-menu-text">Invoice List</span>
                          </Link>
                        </li>
                        <li className="nk-menu-item">
                          <Link
                            // href="student-invoice-details.html"
                            to={"/invoic_detail"}
                            className="nk-menu-link"
                          >
                            <span className="nk-menu-text">
                              Invoice Details
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="nk-menu-item">
                      <Link to={"/setting"} className="nk-menu-link">
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-setting-alt-fill"></em>
                        </span>
                        <span className="nk-menu-text">Settings</span>
                      </Link>
                    </li>
                    <li className="nk-menu-heading">
                      <h6 className="overline-title text-primary-alt">
                        Return to
                      </h6>
                    </li>
                    <li className="nk-menu-item">
                      <a
                        href="https://dashlite.net/demo2/index.html"
                        className="nk-menu-link"
                      >
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-dashlite-alt"></em>
                        </span>
                        <span className="nk-menu-text">Main Dashboard</span>
                      </a>
                    </li>
                    <li className="nk-menu-item">
                      <a
                        href="https://dashlite.net/demo2/components.html"
                        className="nk-menu-link"
                      >
                        <span className="nk-menu-icon">
                          <em className="icon ni ni-layers-fill"></em>
                        </span>
                        <span className="nk-menu-text">All Components</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="nk-wrap">
            <div className="nk-header nk-header-fixed">
              <div className="container-fluid">
                <div className="nk-header-wrap">
                  <div className="nk-menu-trigger d-xl-none ms-n1">
                    <a
                      href="#"
                      className="nk-nav-toggle nk-quick-nav-icon"
                      data-target="sidebarMenu"
                    >
                      <em className="icon ni ni-menu"></em>
                    </a>
                  </div>
                  <div className="nk-header-brand d-xl-none">
                    <a
                      href="https://dashlite.net/demo2/index.html"
                      className="logo-link"
                    >
                      <img
                        className="logo-light logo-img"
                        src="../images/logo.png"
                        srcset="/demo2/images/logo2x.png 2x"
                        alt="logo"
                      />
                      <img
                        className="logo-dark logo-img"
                        src="../images/logo-dark.png"
                        srcset="/demo2/images/logo-dark2x.png 2x"
                        alt="logo-dark"
                      />
                    </a>
                  </div>
                  <div className="nk-header-search ms-3 ms-xl-0">
                    <em className="icon ni ni-search"></em>
                    <input
                      type="text"
                      className="form-control border-transparent form-focus-none"
                      placeholder="Search anything"
                    />
                  </div>
                  <div className="nk-header-tools">
                    <ul className="nk-quick-nav">
                      <li className="dropdown language-dropdown d-none d-sm-block me-n1">
                        <a
                          href="#"
                          className="dropdown-toggle nk-quick-nav-icon"
                          data-bs-toggle="dropdown"
                        >
                          <div className="quick-icon border border-light">
                            <img
                              className="icon"
                              src="../images/flags/english-sq.png"
                              alt=""
                            />
                          </div>
                        </a>
                        <div className="dropdown-menu dropdown-menu-end dropdown-menu-s1">
                          <ul className="language-list">
                            <li>
                              <a href="#" className="language-item">
                                <img
                                  src="../images/flags/english.png"
                                  alt=""
                                  className="language-flag"
                                />
                                <span className="language-name">English</span>
                              </a>
                            </li>
                            <li>
                              <a href="#" className="language-item">
                                <img
                                  src="../images/flags/spanish.png"
                                  alt=""
                                  className="language-flag"
                                />
                                <span className="language-name">Español</span>
                              </a>
                            </li>
                            <li>
                              <a href="#" className="language-item">
                                <img
                                  src="../images/flags/french.png"
                                  alt=""
                                  className="language-flag"
                                />
                                <span className="language-name">Français</span>
                              </a>
                            </li>
                            <li>
                              <a href="#" className="language-item">
                                <img
                                  src="../images/flags/turkey.png"
                                  alt=""
                                  className="language-flag"
                                />
                                <span className="language-name">Türkçe</span>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li className="dropdown chats-dropdown hide-mb-xs">
                        <a
                          href="#"
                          className="dropdown-toggle nk-quick-nav-icon"
                          data-bs-toggle="dropdown"
                        >
                          <div className="icon-status icon-status-na">
                            <em className="icon ni ni-comments"></em>
                          </div>
                        </a>
                        <div className="dropdown-menu dropdown-menu-xl dropdown-menu-end">
                          <div className="dropdown-head">
                            <span className="sub-title nk-dropdown-title">
                              Recent Chats
                            </span>
                            <a href="#">Setting</a>
                          </div>
                          <div className="dropdown-body">
                            <ul className="chat-list">
                              <li className="chat-item">
                                <a className="chat-link" href="message.html">
                                  <div className="chat-media user-avatar">
                                    <span>IH</span>
                                    <span className="status dot dot-lg dot-gray"></span>
                                  </div>
                                  <div className="chat-info">
                                    <div className="chat-from">
                                      <div className="name">Iliash Hossain</div>
                                      <span className="time">Now</span>
                                    </div>
                                    <div className="chat-context">
                                      <div className="text">
                                        You: Please confrim if you got my last
                                        messages.
                                      </div>
                                      <div className="status delivered">
                                        <em className="icon ni ni-check-circle-fill"></em>
                                      </div>
                                    </div>
                                  </div>
                                </a>
                              </li>
                              <li className="chat-item is-unread">
                                <a className="chat-link" href="message.html">
                                  <div className="chat-media user-avatar bg-pink">
                                    <span>AB</span>
                                    <span className="status dot dot-lg dot-success"></span>
                                  </div>
                                  <div className="chat-info">
                                    <div className="chat-from">
                                      <div className="name">
                                        Abu Bin Ishtiyak
                                      </div>
                                      <span className="time">4:49 AM</span>
                                    </div>
                                    <div className="chat-context">
                                      <div className="text">
                                        Hi, I am Ishtiyak, can you help me with
                                        this problem ?
                                      </div>
                                      <div className="status unread">
                                        <em className="icon ni ni-bullet-fill"></em>
                                      </div>
                                    </div>
                                  </div>
                                </a>
                              </li>
                              <li className="chat-item">
                                <a className="chat-link" href="message.html">
                                  <div className="chat-media user-avatar">
                                    <img
                                      src="../images/avatar/b-sm.jpg"
                                      alt=""
                                    />
                                  </div>
                                  <div className="chat-info">
                                    <div className="chat-from">
                                      <div className="name">George Philips</div>
                                      <span className="time">6 Apr</span>
                                    </div>
                                    <div className="chat-context">
                                      <div className="text">
                                        Have you seens the claim from Rose?
                                      </div>
                                    </div>
                                  </div>
                                </a>
                              </li>
                              <li className="chat-item">
                                <a className="chat-link" href="message.html">
                                  <div className="chat-media user-avatar user-avatar-multiple">
                                    <div className="user-avatar">
                                      <img
                                        src="../images/avatar/c-sm.jpg"
                                        alt=""
                                      />
                                    </div>
                                    <div className="user-avatar">
                                      <span>AB</span>
                                    </div>
                                  </div>
                                  <div className="chat-info">
                                    <div className="chat-from">
                                      <div className="name">Softnio Group</div>
                                      <span className="time">27 Mar</span>
                                    </div>
                                    <div className="chat-context">
                                      <div className="text">
                                        You: I just bought a new computer but i
                                        am having some problem
                                      </div>
                                      <div className="status sent">
                                        <em className="icon ni ni-check-circle"></em>
                                      </div>
                                    </div>
                                  </div>
                                </a>
                              </li>
                              <li className="chat-item">
                                <a className="chat-link" href="message.html">
                                  <div className="chat-media user-avatar">
                                    <img
                                      src="../images/avatar/a-sm.jpg"
                                      alt=""
                                    />
                                    <span className="status dot dot-lg dot-success"></span>
                                  </div>
                                  <div className="chat-info">
                                    <div className="chat-from">
                                      <div className="name">Larry Hughes</div>
                                      <span className="time">3 Apr</span>
                                    </div>
                                    <div className="chat-context">
                                      <div className="text">
                                        Hi Frank! How is you doing?
                                      </div>
                                    </div>
                                  </div>
                                </a>
                              </li>
                              <li className="chat-item">
                                <a className="chat-link" href="message.html">
                                  <div className="chat-media user-avatar bg-purple">
                                    <span>TW</span>
                                  </div>
                                  <div className="chat-info">
                                    <div className="chat-from">
                                      <div className="name">Tammy Wilson</div>
                                      <span className="time">27 Mar</span>
                                    </div>
                                    <div className="chat-context">
                                      <div className="text">
                                        You: I just bought a new computer but i
                                        am having some problem
                                      </div>
                                      <div className="status sent">
                                        <em className="icon ni ni-check-circle"></em>
                                      </div>
                                    </div>
                                  </div>
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="dropdown-foot center">
                            <a href="message.html">View All</a>
                          </div>
                        </div>
                      </li>
                      <li className="dropdown notification-dropdown">
                        <a
                          href="#"
                          className="dropdown-toggle nk-quick-nav-icon"
                          data-bs-toggle="dropdown"
                        >
                          <div className="icon-status icon-status-info">
                            <em className="icon ni ni-bell"></em>
                          </div>
                        </a>
                        <div className="dropdown-menu dropdown-menu-xl dropdown-menu-end">
                          <div className="dropdown-head">
                            <span className="sub-title nk-dropdown-title">
                              Notifications
                            </span>
                            <a href="#">Mark All as Read</a>
                          </div>
                          <div className="dropdown-body">
                            <div className="nk-notification">
                              <div className="nk-notification-item dropdown-inner">
                                <div className="nk-notification-icon">
                                  <em className="icon icon-circle bg-warning-dim ni ni-curve-down-right"></em>
                                </div>
                                <div className="nk-notification-content">
                                  <div className="nk-notification-text">
                                    You have requested to{" "}
                                    <span>Widthdrawl</span>
                                  </div>
                                  <div className="nk-notification-time">
                                    2 hrs ago
                                  </div>
                                </div>
                              </div>
                              <div className="nk-notification-item dropdown-inner">
                                <div className="nk-notification-icon">
                                  <em className="icon icon-circle bg-success-dim ni ni-curve-down-left"></em>
                                </div>
                                <div className="nk-notification-content">
                                  <div className="nk-notification-text">
                                    Your <span>Deposit Order</span> is placed
                                  </div>
                                  <div className="nk-notification-time">
                                    2 hrs ago
                                  </div>
                                </div>
                              </div>
                              <div className="nk-notification-item dropdown-inner">
                                <div className="nk-notification-icon">
                                  <em className="icon icon-circle bg-warning-dim ni ni-curve-down-right"></em>
                                </div>
                                <div className="nk-notification-content">
                                  <div className="nk-notification-text">
                                    You have requested to{" "}
                                    <span>Widthdrawl</span>
                                  </div>
                                  <div className="nk-notification-time">
                                    2 hrs ago
                                  </div>
                                </div>
                              </div>
                              <div className="nk-notification-item dropdown-inner">
                                <div className="nk-notification-icon">
                                  <em className="icon icon-circle bg-success-dim ni ni-curve-down-left"></em>
                                </div>
                                <div className="nk-notification-content">
                                  <div className="nk-notification-text">
                                    Your <span>Deposit Order</span> is placed
                                  </div>
                                  <div className="nk-notification-time">
                                    2 hrs ago
                                  </div>
                                </div>
                              </div>
                              <div className="nk-notification-item dropdown-inner">
                                <div className="nk-notification-icon">
                                  <em className="icon icon-circle bg-warning-dim ni ni-curve-down-right"></em>
                                </div>
                                <div className="nk-notification-content">
                                  <div className="nk-notification-text">
                                    You have requested to{" "}
                                    <span>Widthdrawl</span>
                                  </div>
                                  <div className="nk-notification-time">
                                    2 hrs ago
                                  </div>
                                </div>
                              </div>
                              <div className="nk-notification-item dropdown-inner">
                                <div className="nk-notification-icon">
                                  <em className="icon icon-circle bg-success-dim ni ni-curve-down-left"></em>
                                </div>
                                <div className="nk-notification-content">
                                  <div className="nk-notification-text">
                                    Your <span>Deposit Order</span> is placed
                                  </div>
                                  <div className="nk-notification-time">
                                    2 hrs ago
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="dropdown-foot center">
                            <a href="#">View All</a>
                          </div>
                        </div>
                      </li>
                      <li className="dropdown user-dropdown">
                        <a
                          href="#"
                          className="dropdown-toggle me-n1"
                          data-bs-toggle="dropdown"
                        >
                          <div className="user-toggle">
                            <div className="user-avatar sm">
                              <em className="icon ni ni-user-alt"></em>
                            </div>
                            <div className="user-info d-none d-xl-block">
                              <div className="user-status user-status-active">
                                Administator
                              </div>
                              <div className="user-name dropdown-indicator">
                                Abu Bin Ishityak
                              </div>
                            </div>
                          </div>
                        </a>
                        <div className="dropdown-menu dropdown-menu-md dropdown-menu-end">
                          <div className="dropdown-inner user-card-wrap bg-lighter d-none d-md-block">
                            <div className="user-card">
                              <div className="user-avatar">
                                <span>AB</span>
                              </div>
                              <div className="user-info">
                                <span className="lead-text">
                                  Abu Bin Ishtiyak
                                </span>
                                <span className="sub-text">
                                  info@softnio.com
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="dropdown-inner">
                            <ul className="link-list">
                              <li>
                                <Link to={"/admin_profile"}>
                                  <em className="icon ni ni-user-alt"></em>
                                  <span>View Profile</span>
                                </Link>
                              </li>
                              <li>
                                <Link to={"/admin_profile_setting"}>
                                  <em className="icon ni ni-setting-alt"></em>
                                  <span>Account Setting</span>
                                </Link>
                              </li>
                              <li>
                                <Link to={"/admin_profile_activity"}>
                                  <em className="icon ni ni-activity-alt"></em>
                                  <span>Login Activity</span>
                                </Link>
                              </li>
                            </ul>
                          </div>
                          <div className="dropdown-inner">
                            <ul className="link-list">
                              <li>
                                <a href="#">
                                  <em className="icon ni ni-signout"></em>
                                  <span>Sign out</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="nk-content">
              <div className="container-fluid">
                <div className="nk-content-inner">
                  <div className="nk-content-body">
                    <div className="nk-block-head nk-block-head-sm">
                      <div className="nk-block-between">
                        <div className="nk-block-head-content">
                          <h3 className="nk-block-title page-title">
                            Dashboard
                          </h3>
                          <div className="nk-block-des text-soft">
                            <p>Welcome to Learning Management Dashboard.</p>
                          </div>
                        </div>
                        <div className="nk-block-head-content">
                          <div className="toggle-wrap nk-block-tools-toggle">
                            <a
                              href="#"
                              className="btn btn-icon btn-trigger toggle-expand me-n1"
                              data-target="pageMenu"
                            >
                              <em className="icon ni ni-more-v"></em>
                            </a>
                            <div
                              className="toggle-expand-content"
                              data-content="pageMenu"
                            >
                              <ul className="nk-block-tools g-3">
                                <li>
                                  <div className="drodown">
                                    <a
                                      href="#"
                                      className="dropdown-toggle btn btn-white btn-dim btn-outline-light"
                                      data-bs-toggle="dropdown"
                                    >
                                      <em className="d-none d-sm-inline icon ni ni-calender-date"></em>
                                      <span>
                                        <span className="d-none d-md-inline">
                                          Last
                                        </span>
                                        30 Days
                                      </span>
                                      <em className="dd-indc icon ni ni-chevron-right"></em>
                                    </a>
                                    <div className="dropdown-menu dropdown-menu-end">
                                      <ul className="link-list-opt no-bdr">
                                        <li>
                                          <a href="#">
                                            <span>Last 30 Days</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Last 6 Months</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Last 1 Years</span>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </li>
                                <li className="nk-block-tools-opt">
                                  <a href="#" className="btn btn-primary">
                                    <em className="icon ni ni-reports"></em>
                                    <span>Reports</span>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="nk-block">
                      <div className="row g-gs">
                        <div className="col-xxl-6">
                          <div className="row g-gs">
                            <div className="col-md-12">
                              <div className="card">
                                <div className="card-inner">
                                  <div className="card-title-group align-start mb-2">
                                    <div className="card-title">
                                      <h6 className="title">
                                        Students Enrolement
                                      </h6>
                                      <p>
                                        In last 30 days enrolement of students
                                      </p>
                                    </div>
                                    <div className="card-tools">
                                      <em
                                        className="card-hint icon ni ni-help-fill"
                                        data-bs-toggle="tooltip"
                                        data-bs-placement="left"
                                        title="Students Enrolement"
                                      ></em>
                                    </div>
                                  </div>
                                  <div className="align-end gy-3 gx-5 flex-wrap flex-md-nowrap flex-lg-wrap flex-xxl-nowrap">
                                    <div className="nk-sale-data-group flex-md-nowrap g-4">
                                      <div className="nk-sale-data">
                                        <span className="amount">
                                          5490
                                          <span className="change down text-danger">
                                            <em className="icon ni ni-arrow-long-down"></em>
                                            16.93%
                                          </span>
                                        </span>
                                        <span className="sub-title">
                                          This Month
                                        </span>
                                      </div>
                                      <div className="nk-sale-data">
                                        <span className="amount">
                                          1480
                                          <span className="change up text-success">
                                            <em className="icon ni ni-arrow-long-up"></em>
                                            4.26%
                                          </span>
                                        </span>
                                        <span className="sub-title">
                                          This Week
                                        </span>
                                      </div>
                                    </div>
                                    <div className="nk-sales-ck sales-revenue">
                                      <canvas
                                        className="student-enrole"
                                        id="enrolement"
                                      ></canvas>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="card">
                                <div className="nk-ecwg nk-ecwg3">
                                  <div className="card-inner pb-0">
                                    <div className="card-title-group">
                                      <div className="card-title">
                                        <h6 className="title">Total Sales</h6>
                                      </div>
                                    </div>
                                    <div className="data">
                                      <div className="data-group">
                                        <div className="amount fw-normal">
                                          $9,495.20
                                        </div>
                                        <div className="info text-end">
                                          <span className="change up text-danger">
                                            <em className="icon ni ni-arrow-long-up"></em>
                                            4.63%
                                          </span>
                                          <br />
                                          <span>vs. last month</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="nk-ecwg3-ck">
                                    <canvas
                                      className="courseSells"
                                      id="totalSells"
                                    ></canvas>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="card">
                                <div className="nk-ecwg nk-ecwg3">
                                  <div className="card-inner pb-0">
                                    <div className="card-title-group">
                                      <div className="card-title">
                                        <h6 className="title">
                                          This week so far
                                        </h6>
                                      </div>
                                    </div>
                                    <div className="data">
                                      <div className="data-group">
                                        <div className="amount fw-normal">
                                          $2,995.81
                                        </div>
                                        <div className="info text-end">
                                          <span className="change up text-danger">
                                            <em className="icon ni ni-arrow-long-up"></em>
                                            7.13%
                                          </span>
                                          <br />
                                          <span>vs. last week</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="nk-ecwg3-ck">
                                    <canvas
                                      className="courseSells"
                                      id="weeklySells"
                                    ></canvas>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="card card-full">
                            <div className="card-inner">
                              <div className="card-title-group align-start mb-4">
                                <div className="card-title">
                                  <h6 className="title mb-1">Top Categories</h6>
                                  <p>In last 15 days buy and sells overview.</p>
                                </div>
                                <div className="card-tools">
                                  <div className="drodown">
                                    <a
                                      href="#"
                                      className="dropdown-toggle btn btn-icon btn-trigger"
                                      data-bs-toggle="dropdown"
                                    >
                                      <em className="icon ni ni-more-h"></em>
                                    </a>
                                    <div className="dropdown-menu dropdown-menu-sm dropdown-menu-end">
                                      <ul className="link-list-opt no-bdr">
                                        <li>
                                          <a href="#" className="active">
                                            <span>15 Days</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>30 Days</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>3 Months</span>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="d-flex">
                                <div className="h-250px mt-n2 flex-grow-1">
                                  <canvas
                                    className="course-progress-chart"
                                    id="courseProgress"
                                  ></canvas>
                                </div>
                                <ul className="flex-shrink-0 gy-2">
                                  <li className="align-center">
                                    <span
                                      className="dot dot-lg sq me-1"
                                      data-bg="#f98c45"
                                    ></span>
                                    <span> Web Development</span>
                                  </li>
                                  <li className="align-center">
                                    <span
                                      className="dot dot-lg sq me-1"
                                      data-bg="#9cabff"
                                    ></span>
                                    <span> Mobile Application</span>
                                  </li>
                                  <li className="align-center">
                                    <span
                                      className="dot dot-lg sq me-1"
                                      data-bg="#8feac5"
                                    ></span>
                                    <span> Graphics Design</span>
                                  </li>
                                  <li className="align-center">
                                    <span
                                      className="dot dot-lg sq me-1"
                                      data-bg="#6b79c8"
                                    ></span>
                                    <span> Database</span>
                                  </li>
                                  <li className="align-center">
                                    <span
                                      className="dot dot-lg sq me-1"
                                      data-bg="#79f1dc"
                                    ></span>
                                    <span> Marketing</span>
                                  </li>
                                  <li className="align-center">
                                    <span
                                      className="dot dot-lg sq me-1"
                                      data-bg="#FF65B6"
                                    ></span>
                                    <span> Machine Learning</span>
                                  </li>
                                  <li className="align-center">
                                    <span
                                      className="dot dot-lg sq me-1"
                                      data-bg="#6A29FF"
                                    ></span>
                                    <span> Data Science</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-xxl-4">
                          <div className="card h-100">
                            <div className="card-inner">
                              <div className="card-title-group mb-2">
                                <div className="card-title">
                                  <h6 className="title">Top Courses</h6>
                                </div>
                                <div className="card-tools">
                                  <div className="dropdown">
                                    <a
                                      href="#"
                                      className="dropdown-toggle link link-light link-sm dropdown-indicator"
                                      data-bs-toggle="dropdown"
                                    >
                                      Weekly
                                    </a>
                                    <div className="dropdown-menu dropdown-menu-sm dropdown-menu-end">
                                      <ul className="link-list-opt no-bdr">
                                        <li>
                                          <a href="#">
                                            <span>Daily</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#" className="active">
                                            <span>Weekly</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Monthly</span>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <ul className="nk-top-products">
                                <li className="item">
                                  <div className="user-avatar sq bg-success-dim me-3">
                                    <span>UI/X</span>
                                  </div>
                                  <div className="info">
                                    <div className="title">
                                      UI/UX Design with Adobe XD
                                    </div>
                                    <div className="price">$85.00</div>
                                  </div>
                                  <div className="total">
                                    <div className="amount">$2,125.00</div>
                                    <div className="count">25 Sold</div>
                                  </div>
                                </li>
                                <li className="item">
                                  <div className="user-avatar sq bg-warning-dim me-3">
                                    <span>AD</span>
                                  </div>
                                  <div className="info">
                                    <div className="title">
                                      Android App Development
                                    </div>
                                    <div className="price">$95.00</div>
                                  </div>
                                  <div className="total">
                                    <div className="amount">$1,710.00</div>
                                    <div className="count">10 Sold</div>
                                  </div>
                                </li>
                                <li className="item">
                                  <div className="user-avatar sq bg-danger-dim me-3">
                                    <span>WD</span>
                                  </div>
                                  <div className="info">
                                    <div className="title">
                                      Wordpress Development
                                    </div>
                                    <div className="price">$70.00</div>
                                  </div>
                                  <div className="total">
                                    <div className="amount">$1050.00</div>
                                    <div className="count">15 Sold</div>
                                  </div>
                                </li>
                                <li className="item">
                                  <div className="user-avatar sq bg-primary-dim me-3">
                                    <span>ML</span>
                                  </div>
                                  <div className="info">
                                    <div className="title">
                                      Machine Learning
                                    </div>
                                    <div className="price">$110.00</div>
                                  </div>
                                  <div className="total">
                                    <div className="amount">$990.00</div>
                                    <div className="count">10 Sold</div>
                                  </div>
                                </li>
                                <li className="item">
                                  <div className="user-avatar sq bg-info-dim me-3">
                                    <span>RD</span>
                                  </div>
                                  <div className="info">
                                    <div className="title">
                                      Responsive Design
                                    </div>
                                    <div className="price">$80.00</div>
                                  </div>
                                  <div className="total">
                                    <div className="amount">$960.00</div>
                                    <div className="count">12 Sold</div>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-xxl-4">
                          <div className="card card-full">
                            <div className="card-inner-group">
                              <div className="card-inner">
                                <div className="card-title-group">
                                  <div className="card-title">
                                    <h6 className="title">Top Instructors</h6>
                                  </div>
                                  <div className="card-tools">
                                    <a
                                      href="instructor-list.html"
                                      className="link"
                                    >
                                      View All
                                    </a>
                                  </div>
                                </div>
                              </div>
                              <div className="card-inner card-inner-md">
                                <div className="review-item d-flex justify-content-between">
                                  <div className="user-card">
                                    <div className="user-avatar bg-primary-dim">
                                      <span>AB</span>
                                    </div>
                                    <div className="user-info">
                                      <span className="lead-text">
                                        Abu Bin Ishtiyak
                                      </span>
                                      <span className="sub-text">
                                        info@softnio.com
                                      </span>
                                    </div>
                                  </div>
                                  <div className="review-status">
                                    <ul className="review-stars d-flex">
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                    </ul>
                                    <div className="review-count">
                                      25 Reviews
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="card-inner card-inner-md">
                                <div className="review-item d-flex justify-content-between">
                                  <div className="user-card">
                                    <div className="user-avatar bg-info-dim">
                                      <span>AL</span>
                                    </div>
                                    <div className="user-info">
                                      <span className="lead-text">
                                        Ashley Lawson
                                      </span>
                                      <span className="sub-text">
                                        ashley@softnio.com
                                      </span>
                                    </div>
                                  </div>
                                  <div className="review-status">
                                    <ul className="review-stars d-flex">
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-half-fill text-warning"></em>
                                      </li>
                                    </ul>
                                    <div className="review-count">
                                      22 Reviews
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="card-inner card-inner-md">
                                <div className="review-item d-flex justify-content-between">
                                  <div className="user-card">
                                    <div className="user-avatar bg-warning-dim">
                                      <span>JM</span>
                                    </div>
                                    <div className="user-info">
                                      <span className="lead-text">
                                        Jane Montgomery
                                      </span>
                                      <span className="sub-text">
                                        jane84@example.com
                                      </span>
                                    </div>
                                  </div>
                                  <div className="review-status">
                                    <ul className="review-stars d-flex">
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-half-fill text-warning"></em>
                                      </li>
                                    </ul>
                                    <div className="review-count">
                                      19 Reviews
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="card-inner card-inner-md">
                                <div className="review-item d-flex justify-content-between">
                                  <div className="user-card">
                                    <div className="user-avatar bg-pink-dim">
                                      <span>LH</span>
                                    </div>
                                    <div className="user-info">
                                      <span className="lead-text">
                                        Larry Henry
                                      </span>
                                      <span className="sub-text">
                                        larry108@example.com
                                      </span>
                                    </div>
                                  </div>
                                  <div className="review-status">
                                    <ul className="review-stars d-flex">
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star-fill text-warning"></em>
                                      </li>
                                      <li>
                                        <em className="icon ni ni-star text-warning"></em>
                                      </li>
                                    </ul>
                                    <div className="review-count">
                                      24 Reviews
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-xxl-4">
                          <div className="card h-100">
                            <div className="card-inner border-bottom">
                              <div className="card-title-group">
                                <div className="card-title">
                                  <h6 className="title">Support Requests</h6>
                                </div>
                                <div className="card-tools">
                                  <a href="#" className="link">
                                    All Requests
                                  </a>
                                </div>
                              </div>
                            </div>
                            <ul className="nk-support">
                              <li className="nk-support-item">
                                <div className="user-avatar">
                                  <img src="../images/avatar/a-sm.jpg" alt="" />
                                </div>
                                <div className="nk-support-content">
                                  <div className="title">
                                    <span>Vincent Lopez</span>
                                    <div className="status delivered">
                                      <em className="icon ni ni-check-circle-fill"></em>
                                    </div>
                                  </div>
                                  <p>
                                    Thanks for contact us with your issues...
                                  </p>
                                  <span className="time">6 min ago</span>
                                </div>
                              </li>
                              <li className="nk-support-item">
                                <div className="user-avatar bg-purple-dim">
                                  <span>DM</span>
                                </div>
                                <div className="nk-support-content">
                                  <div className="title">
                                    <span>Daniel Moore</span>
                                    <div className="status unread">
                                      <em className="icon ni ni-bullet-fill"></em>
                                    </div>
                                  </div>
                                  <p>
                                    Thanks for contact us with your issues...
                                  </p>
                                  <span className="time">2 Hours ago</span>
                                </div>
                              </li>
                              <li className="nk-support-item">
                                <div className="user-avatar">
                                  <img src="../images/avatar/b-sm.jpg" alt="" />
                                </div>
                                <div className="nk-support-content">
                                  <div className="title">
                                    <span>Larry Henry</span>
                                    <div className="status sent">
                                      <em className="icon ni ni-check-circle"></em>
                                    </div>
                                  </div>
                                  <p>
                                    Thanks for contact us with your issues...
                                  </p>
                                  <span className="time">3 Hours ago</span>
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="col-md-6 col-xxl-8">
                          <div className="card h-100">
                            <div className="card-inner">
                              <div className="card-title-group align-start pb-3 g-2">
                                <div className="card-title card-title-sm">
                                  <h6 className="title">Active Students</h6>
                                  <p>
                                    How do your students visited in the time.
                                  </p>
                                </div>
                                <div className="card-tools">
                                  <em
                                    className="card-hint icon ni ni-help"
                                    data-bs-toggle="tooltip"
                                    data-bs-placement="left"
                                    title="Users of this month"
                                  ></em>
                                </div>
                              </div>
                              <div className="analytic-au">
                                <div className="analytic-data-group analytic-au-group g-3">
                                  <div className="analytic-data analytic-au-data">
                                    <div className="title">Monthly</div>
                                    <div className="amount">9.28K</div>
                                    <div className="change up">
                                      <em className="icon ni ni-arrow-long-up"></em>
                                      4.63%
                                    </div>
                                  </div>
                                  <div className="analytic-data analytic-au-data">
                                    <div className="title">Weekly</div>
                                    <div className="amount">2.69K</div>
                                    <div className="change down">
                                      <em className="icon ni ni-arrow-long-down"></em>
                                      1.92%
                                    </div>
                                  </div>
                                  <div className="analytic-data analytic-au-data">
                                    <div className="title">Daily (Avg)</div>
                                    <div className="amount">0.94K</div>
                                    <div className="change up">
                                      <em className="icon ni ni-arrow-long-up"></em>
                                      3.45%
                                    </div>
                                  </div>
                                </div>
                                <div className="analytic-au-ck">
                                  <canvas
                                    className="analytics-au-chart"
                                    id="analyticAuData"
                                  ></canvas>
                                </div>
                                <div className="chart-label-group">
                                  <div className="chart-label">
                                    01 Jan, 2020
                                  </div>
                                  <div className="chart-label">
                                    30 Jan, 2020
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-md-6">
                          <div className="card card-full overflow-hidden">
                            <div className="nk-ecwg nk-ecwg4 h-100">
                              <div className="card-inner flex-grow-1">
                                <div className="card-title-group mb-4">
                                  <div className="card-title">
                                    <h6 className="title">Traffic Sources</h6>
                                  </div>
                                  <div className="card-tools">
                                    <div className="dropdown">
                                      <a
                                        href="#"
                                        className="dropdown-toggle link link-light link-sm dropdown-indicator"
                                        data-bs-toggle="dropdown"
                                      >
                                        30 Days
                                      </a>
                                      <div className="dropdown-menu dropdown-menu-sm dropdown-menu-end">
                                        <ul className="link-list-opt no-bdr">
                                          <li>
                                            <a href="#">
                                              <span>15 Days</span>
                                            </a>
                                          </li>
                                          <li>
                                            <a href="#" className="active">
                                              <span>30 Days</span>
                                            </a>
                                          </li>
                                          <li>
                                            <a href="#">
                                              <span>3 Months</span>
                                            </a>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="data-group">
                                  <div className="nk-ecwg4-ck">
                                    <canvas
                                      className="lms-doughnut-s1"
                                      id="trafficSources"
                                    ></canvas>
                                  </div>
                                  <ul className="nk-ecwg4-legends">
                                    <li>
                                      <div className="title">
                                        <span
                                          className="dot dot-lg sq"
                                          data-bg="#9cabff"
                                        ></span>
                                        <span>Organic Search</span>
                                      </div>
                                      <div className="amount amount-xs">
                                        4,305
                                      </div>
                                    </li>
                                    <li>
                                      <div className="title">
                                        <span
                                          className="dot dot-lg sq"
                                          data-bg="#ffa9ce"
                                        ></span>
                                        <span>Referrals</span>
                                      </div>
                                      <div className="amount amount-xs">
                                        482
                                      </div>
                                    </li>
                                    <li>
                                      <div className="title">
                                        <span
                                          className="dot dot-lg sq"
                                          data-bg="#b8acff"
                                        ></span>
                                        <span>Social Media</span>
                                      </div>
                                      <div className="amount amount-xs">
                                        859
                                      </div>
                                    </li>
                                    <li>
                                      <div className="title">
                                        <span
                                          className="dot dot-lg sq"
                                          data-bg="#f9db7b"
                                        ></span>
                                        <span>Others</span>
                                      </div>
                                      <div className="amount amount-xs">
                                        138
                                      </div>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                              <div className="card-inner card-inner-md bg-light">
                                <div className="card-note">
                                  <em className="icon ni ni-info-fill"></em>
                                  <span>
                                    Traffic channels have beed generating the
                                    most traffics over past days.
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="nk-footer">
              <div className="container-fluid">
                <div className="nk-footer-wrap">
                  <div className="nk-footer-copyright">
                    &copy; 2024 DashLite. Template by
                    <a href="https://softnio.com/" target="_blank">
                      Softnio
                    </a>
                  </div>
                  <div className="nk-footer-links">
                    <ul className="nav nav-sm">
                      <li className="nav-item dropup">
                        <a
                          href="#"
                          className="dropdown-toggle dropdown-indicator has-indicator nav-link text-base"
                          data-bs-toggle="dropdown"
                          data-offset="0,10"
                        >
                          <span>English</span>
                        </a>
                        <div className="dropdown-menu dropdown-menu-sm dropdown-menu-end">
                          <ul className="language-list">
                            <li>
                              <a href="#" className="language-item">
                                <span className="language-name">English</span>
                              </a>
                            </li>
                            <li>
                              <a href="#" className="language-item">
                                <span className="language-name">Español</span>
                              </a>
                            </li>
                            <li>
                              <a href="#" className="language-item">
                                <span className="language-name">Français</span>
                              </a>
                            </li>
                            <li>
                              <a href="#" className="language-item">
                                <span className="language-name">Türkçe</span>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li className="nav-item">
                        <a
                          data-bs-toggle="modal"
                          href="#region"
                          className="nav-link"
                        >
                          <em className="icon ni ni-globe"></em>
                          <span className="ms-1">Select Region</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" tabindex="-1" role="dialog" id="region">
        <div className="modal-dialog modal-lg" role="document">
          <div className="modal-content">
            <a href="#" className="close" data-bs-dismiss="modal">
              <em className="icon ni ni-cross-sm"></em>
            </a>
            <div className="modal-body modal-body-md">
              <h5 className="title mb-4">Select Your Country</h5>
              <div className="nk-country-region">
                <ul className="country-list text-center gy-2">
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/arg.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Argentina</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/aus.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Australia</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/bangladesh.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Bangladesh</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../assets/images/flags/canada.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">
                        Canada <small>(English)</small>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/china.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Centrafricaine</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/china.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">China</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/french.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">France</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/germany.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Germany</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/iran.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Iran</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/italy.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Italy</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/mexico.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">México</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/philipine.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Philippines</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/portugal.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Portugal</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/s-africa.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">South Africa</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/spanish.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Spain</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/switzerland.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">Switzerland</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/uk.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">United Kingdom</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="country-item">
                      <img
                        src="../images/flags/english.png"
                        alt=""
                        className="country-flag"
                      />
                      <span className="country-name">United State</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ul className="nk-sticky-toolbar">
        <li className="demo-layout">
          <a
            className="toggle tipinfo"
            data-target="demoML"
            href="#"
            title="Main Demo Preview"
          >
            <em className="icon ni ni-dashlite"></em>
          </a>
        </li>
        <li className="demo-thumb">
          <a
            className="toggle tipinfo"
            data-target="demoUC"
            href="#"
            title="Use Case Concept"
          >
            <em className="icon ni ni-menu-squared"></em>
          </a>
        </li>
        <li className="demo-settings">
          <a
            className="toggle tipinfo"
            data-target="settingPanel"
            href="#"
            title="Demo Settings"
          >
            <em className="icon ni ni-setting-alt"></em>
          </a>
        </li>
        <li className="demo-purchase">
          <a
            className="tipinfo"
            target="_blank"
            href="https://assets/1.envato.market/e0y3g"
            title="Purchase"
          >
            <em className="icon ni ni-cart"></em>
          </a>
        </li>
      </ul>
      <div
        className="nk-demo-panel nk-demo-panel-2x toggle-slide toggle-slide-right"
        data-content="demoML"
        data-toggle-overlay="true"
        data-toggle-body="true"
        data-toggle-screen="any"
      >
        <div className="nk-demo-head">
          <h6 className="mb-0">Switch Demo Layout</h6>
          <a
            className="nk-demo-close toggle btn btn-icon btn-trigger revarse mr-n2"
            data-target="demoML"
            href="#"
          >
            <em className="icon ni ni-cross"></em>
          </a>
        </div>
        <div className="nk-demo-list" data-simplebar>
          <div className="nk-demo-item">
            <a href="https://assets/assets/dashlite.net/demo1/index.html">
              <div className="nk-demo-image bg-blue">
                <img
                  className="bg-purple"
                  src="../../images/landing/layout-1d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-1d2x.jpg 2x"
                  alt="Demo Layout 1"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 1</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo2/index.html">
              <div className="nk-demo-image bg-purple">
                <img
                  src="../../images/landing/layout-2d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-2d2x.jpg 2x"
                  alt="Demo Layout 2"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 2</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo3/index.html">
              <div className="nk-demo-image bg-success">
                <img
                  src="../../images/landing/layout-3d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-3d2x.jpg 2x"
                  alt="Demo Layout 3"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 3</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo4/index.html">
              <div className="nk-demo-image bg-indigo">
                <img
                  src="../../images/landing/layout-4d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-4d2x.jpg 2x"
                  alt="Demo Layout 4"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 4</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo5/index.html">
              <div className="nk-demo-image bg-orange">
                <img
                  src="../../images/landing/layout-5d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-5d2x.jpg 2x"
                  alt="Demo Layout 5"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 5</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo6/index.html">
              <div className="nk-demo-image bg-purple">
                <img
                  src="../../images/landing/layout-6d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-6d2x.jpg 2x"
                  alt="Demo Layout 6"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 6</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo7/index.html">
              <div className="nk-demo-image bg-teal">
                <img
                  src="../../images/landing/layout-7d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-7d2x.jpg 2x"
                  alt="Demo Layout 7"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 7</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo8/index.html">
              <div className="nk-demo-image bg-azure">
                <img
                  src="../../images/landing/layout-8d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-8d2x.jpg 2x"
                  alt="Demo Layout 8"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 8</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo9/index.html">
              <div className="nk-demo-image bg-pink">
                <img
                  src="../../images/landing/layout-9d.jpg"
                  srcset="https://assets/dashlite.net/images/landing/layout-9d2x.jpg 2x"
                  alt="Demo Layout 9"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Demo Layout 9</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/landing/index.html">
              <div className="nk-demo-image bg-red">
                <img
                  src="../../images/landing/main-landing.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/main-landing2x.jpg 2x
                "
                  alt="Landing Page"
                />
              </div>
              <span className="nk-demo-title">
                <strong>Landing Page</strong>
                <span className="badge badge-danger ml-1">Free</span>
              </span>
            </a>
          </div>
        </div>
      </div>
      <div
        className="nk-demo-panel nk-demo-panel-2x toggle-slide toggle-slide-right"
        data-content="demoUC"
        data-toggle-overlay="true"
        data-toggle-body="true"
        data-toggle-screen="any"
      >
        <div className="nk-demo-head">
          <h6 className="mb-0">Use Case Concept</h6>
          <a
            className="nk-demo-close toggle btn btn-icon btn-trigger revarse mr-n2"
            data-target="demoUC"
            href="#"
          >
            <em className="icon ni ni-cross"></em>
          </a>
        </div>
        <div className="nk-demo-list" data-simplebar>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo9/copywriter/index.html">
              <div className="nk-demo-image bg-indigo">
                <img
                  src="../../images/landing/demo-ai-copywriter.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-ai-copywriter2x.jpg 2x
                "
                  alt="ai-copywriter"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo9</em>
                <br />
                <strong>Ai Copywriter Panel</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo7/pharmacy/index.html">
              <div className="nk-demo-image bg-warning">
                <img
                  src="../../images/landing/demo-pharmacy.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-pharmacy2x.jpg 2x
                "
                  alt="pharmacy"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo7</em>
                <br />
                <strong>Pharmacy Management Panel</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo5/loan/index.html">
              <div className="nk-demo-image bg-purple">
                <img
                  src="../../images/landing/demo-loan.jpg"
                  srcset="https://assets/dashlite.net/images/landing/demo-loan2x.jpg 2x"
                  alt="loan"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo5</em>
                <br />
                <strong>Loan Management Panel</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo2/ecommerce/index.html">
              <div className="nk-demo-image bg-dark">
                <img
                  src="../../images/landing/demo-ecommerce.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-ecommerce2x.jpg 2x
                "
                  alt="Ecommerce"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo2</em>
                <br />
                <strong>E-Commerce Panel</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="index.html">
              <div className="nk-demo-image bg-danger">
                <img
                  src="../../images/landing/demo-lms.jpg"
                  srcset="https://assets/dashlite.net/images/landing/demo-lms2x.jpg 2x"
                  alt="LMS"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo2</em>
                <br />
                <strong>LMS / Learning Management System</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo1/crm/index.html">
              <div className="nk-demo-image bg-info">
                <img
                  src="../../images/landing/demo-crm.jpg"
                  srcset="https://assets/dashlite.net/images/landing/demo-crm2x.jpg 2x"
                  alt="CRM / Customer Relationship"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo1</em>
                <br />
                <strong>CRM / Customer Relationship Management</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo7/hospital/index.html">
              <div className="nk-demo-image bg-indigo">
                <img
                  src="../../images/landing/demo-hospital.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-hospital2x.jpg 2x
                "
                  alt="Hospital Managemen"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo7</em>
                <br />
                <strong>Hospital Management</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo1/hotel/index.html">
              <div className="nk-demo-image bg-pink">
                <img
                  src="../../images/landing/demo-hotel.jpg"
                  srcset="https://assets/dashlite.net/images/landing/demo-hotel2x.jpg 2x"
                  alt="Hotel Managemen"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo1</em>
                <br />
                <strong>Hotel Management</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo3/cms/index.html">
              <div className="nk-demo-image bg-dark">
                <img
                  src="../../images/landing/demo-cms.jpg"
                  srcset="https://assets/dashlite.net/images/landing/demo-cms2x.jpg 2x"
                  alt="cms"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo3</em>
                <br />
                <strong>CMS Panel</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo5/crypto/index.html">
              <div className="nk-demo-image bg-warning">
                <img
                  src="../../images/landing/demo-buysell.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-buysell2x.jpg 2x
                "
                  alt="Crypto BuySell / Wallet"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo5</em>
                <br />
                <strong>Crypto BuySell Panel</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo6/invest/index.html">
              <div className="nk-demo-image bg-indigo">
                <img
                  src="../../images/landing/demo-invest.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-invest2x.jpg 2x
                "
                  alt="HYIP / Investment"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo6</em>
                <br />
                <strong>HYIP / Investment Panel</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo3/apps/file-manager.html">
              <div className="nk-demo-image bg-purple">
                <img
                  src="../../images/landing/demo-file-manager.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-file-manager2x.jpg 2x
                "
                  alt="File Manager"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo3</em>
                <br />
                <strong>Apps - File Manager</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo4/subscription/index.html">
              <div className="nk-demo-image bg-primary">
                <img
                  src="../../images/landing/demo-subscription.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-subscription2x.jpg 2x
                "
                  alt="SAAS / Subscription"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo4</em>
                <br />
                <strong>SAAS / Subscription Panel</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/covid/index.html">
              <div className="nk-demo-image bg-danger">
                <img
                  src="../../images/landing/demo-covid19.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-covid192x.jpg 2x
                "
                  alt="Covid Situation"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Covid</em>
                <br />
                <strong>Coronavirus Situation</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo3/apps/messages.html">
              <div className="nk-demo-image bg-success">
                <img
                  src="../../images/landing/demo-messages.jpg"
                  srcset="
                  https://assets/dashlite.net/images/landing/demo-messages2x.jpg 2x
                "
                  alt="Messages"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo3</em>
                <br />
                <strong>Apps - Messages</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo3/apps/mailbox.html">
              <div className="nk-demo-image bg-purple">
                <img
                  src="../../images/landing/demo-inbox.jpg"
                  srcset="https://assets/dashlite.net/images/landing/demo-inbox2x.jpg 2x"
                  alt="Inbox"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo3</em>
                <br />
                <strong>Apps - Mailbox</strong>
              </span>
            </a>
          </div>
          <div className="nk-demo-item">
            <a href="https://assets/dashlite.net/demo3/apps/chats.html">
              <div className="nk-demo-image bg-purple">
                <img
                  src="../../images/landing/demo-chats.jpg"
                  srcset="https://assets/dashlite.net/images/landing/demo-chats2x.jpg 2x"
                  alt="Chats / Messenger"
                />
              </div>
              <span className="nk-demo-title">
                <em className="text-primary">Demo3</em>
                <br />
                <strong>Apps - Chats</strong>
              </span>
            </a>
          </div>
        </div>
      </div>
      <div
        className="nk-demo-panel toggle-slide toggle-slide-right"
        data-content="settingPanel"
        data-toggle-overlay="true"
        data-toggle-body="true"
        data-toggle-screen="any"
      >
        <div className="nk-demo-head">
          <h6 className="mb-0">Preview Settings</h6>
          <a
            className="nk-demo-close toggle btn btn-icon btn-trigger revarse mr-n2"
            data-target="settingPanel"
            href="#"
          >
            <em className="icon ni ni-cross"></em>
          </a>
        </div>
        <div className="nk-opt-panel" data-simplebar>
          <div className="nk-opt-set">
            <div className="nk-opt-set-title">Direction Change</div>
            <div className="nk-opt-list col-2x">
              <div
                className="nk-opt-item only-text active"
                data-key="dir"
                data-update="ltr"
              >
                <span className="nk-opt-item-bg">
                  <span className="nk-opt-item-name">LTR Mode</span>
                </span>
              </div>
              <div
                className="nk-opt-item only-text"
                data-key="dir"
                data-update="rtl"
              >
                <span className="nk-opt-item-bg">
                  <span className="nk-opt-item-name">RTL Mode</span>
                </span>
              </div>
            </div>
          </div>
          <div className="nk-opt-set">
            <div className="nk-opt-set-title">Main UI Style</div>
            <div className="nk-opt-list col-2x">
              <div
                className="nk-opt-item only-text active"
                data-key="style"
                data-update="ui-default"
              >
                <span className="nk-opt-item-bg">
                  <span className="nk-opt-item-name">Default</span>
                </span>
              </div>
              <div
                className="nk-opt-item only-text"
                data-key="style"
                data-update="ui-bordered"
              >
                <span className="nk-opt-item-bg">
                  <span className="nk-opt-item-name">Bordered</span>
                </span>
              </div>
            </div>
          </div>
          <div className="nk-opt-set nk-opt-set-aside">
            <div className="nk-opt-set-title">Sidebar Style</div>
            <div className="nk-opt-list col-4x">
              <div
                className="nk-opt-item"
                data-key="aside"
                data-update="is-light"
              >
                <span className="nk-opt-item-bg is-light">
                  <span className="bg-lighter"></span>
                </span>
                <span className="nk-opt-item-name">White</span>
              </div>
              <div
                className="nk-opt-item"
                data-key="aside"
                data-update="is-default"
              >
                <span className="nk-opt-item-bg is-light">
                  <span className="bg-light"></span>
                </span>
                <span className="nk-opt-item-name">Light</span>
              </div>
              <div
                className="nk-opt-item active"
                data-key="aside"
                data-update="is-dark"
              >
                <span className="nk-opt-item-bg">
                  <span className="bg-dark"></span>
                </span>
                <span className="nk-opt-item-name">Dark</span>
              </div>
              <div
                className="nk-opt-item"
                data-key="aside"
                data-update="is-theme"
              >
                <span className="nk-opt-item-bg">
                  <span className="bg-theme"></span>
                </span>
                <span className="nk-opt-item-name">Theme</span>
              </div>
            </div>
          </div>
          <div className="nk-opt-set nk-opt-set-header">
            <div className="nk-opt-set-title">Header Style</div>
            <div className="nk-opt-list col-4x">
              <div
                className="nk-opt-item active"
                data-key="header"
                data-update="is-light"
              >
                <span className="nk-opt-item-bg is-light">
                  <span className="bg-lighter"></span>
                </span>
                <span className="nk-opt-item-name">White</span>
              </div>
              <div
                className="nk-opt-item"
                data-key="header"
                data-update="is-default"
              >
                <span className="nk-opt-item-bg is-light">
                  <span className="bg-light"></span>
                </span>
                <span className="nk-opt-item-name">Light</span>
              </div>
              <div
                className="nk-opt-item"
                data-key="header"
                data-update="is-dark"
              >
                <span className="nk-opt-item-bg">
                  <span className="bg-dark"></span>
                </span>
                <span className="nk-opt-item-name">Dark</span>
              </div>
              <div
                className="nk-opt-item"
                data-key="header"
                data-update="is-theme"
              >
                <span className="nk-opt-item-bg">
                  <span className="bg-theme"></span>
                </span>
                <span className="nk-opt-item-name">Theme</span>
              </div>
            </div>
          </div>
          <div className="nk-opt-set nk-opt-set-skin">
            <div className="nk-opt-set-title">Primary Skin</div>
            <div className="nk-opt-list">
              <div
                className="nk-opt-item active"
                data-key="skin"
                data-update="default"
              >
                <span className="nk-opt-item-bg">
                  <span className="skin-default"></span>
                </span>
                <span className="nk-opt-item-name">Default</span>
              </div>
              <div className="nk-opt-item" data-key="skin" data-update="blue">
                <span className="nk-opt-item-bg">
                  <span className="skin-blue"></span>
                </span>
                <span className="nk-opt-item-name">Blue</span>
              </div>
              <div
                className="nk-opt-item"
                data-key="skin"
                data-update="egyptian"
              >
                <span className="nk-opt-item-bg">
                  <span className="skin-egyptian"></span>
                </span>
                <span className="nk-opt-item-name">Egyptian</span>
              </div>
              <div
                className="nk-opt-item"
                data-key="skin"
                data-update="bluelite"
              >
                <span className="nk-opt-item-bg">
                  <span className="skin-bluelite"></span>
                </span>
                <span className="nk-opt-item-name">Blue Light</span>
              </div>
              <div className="nk-opt-item" data-key="skin" data-update="green">
                <span className="nk-opt-item-bg">
                  <span className="skin-green"></span>
                </span>
                <span className="nk-opt-item-name">Green</span>
              </div>
              <div className="nk-opt-item" data-key="skin" data-update="red">
                <span className="nk-opt-item-bg">
                  <span className="skin-red"></span>
                </span>
                <span className="nk-opt-item-name">Red</span>
              </div>
            </div>
          </div>
          <div className="nk-opt-set">
            <div className="nk-opt-set-title">Skin Mode</div>
            <div className="nk-opt-list col-2x">
              <div
                className="nk-opt-item active"
                data-key="mode"
                data-update="light-mode"
              >
                <span className="nk-opt-item-bg is-light">
                  <span className="theme-light"></span>
                </span>
                <span className="nk-opt-item-name">Light Skin</span>
              </div>
              <div
                className="nk-opt-item"
                data-key="mode"
                data-update="dark-mode"
              >
                <span className="nk-opt-item-bg">
                  <span className="theme-dark"></span>
                </span>
                <span className="nk-opt-item-name">Dark Skin</span>
              </div>
            </div>
          </div>
          <div className="nk-opt-reset">
            <a href="#" className="reset-opt-setting">
              Reset Setting
            </a>
          </div>
        </div>
      </div>
      <div className="pmo-lv pmo-dark">
        <a className="pmo-close" href="#">
          <em className="ni ni-cross"></em>
        </a>
        <a
          className="pmo-wrap"
          target="_blank"
          href="https://assets/softnio.com/get-early-access/"
        >
          <div className="pmo-text text-white">
            Looking for functional script for Investment Platform? Check out
            <em className="ni ni-arrow-long-right"></em>
          </div>
        </a>
      </div>
      <a
        className="pmo-st pmo-dark"
        target="_blank"
        href="https://assets/softnio.com/get-early-access/"
      >
        <div className="pmo-st-img">
          <img
            src="../../assets/images/landing/promo-investorm.png"
            alt="Investorm"
          />
        </div>
        <div className="pmo-st-text">
          Looking for Advanced <br />
          Investment Platform?
        </div>
      </a>
    </div>
  );
}

export default Index;
