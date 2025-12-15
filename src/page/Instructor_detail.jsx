import React from "react";

function Instructor_detail() {
  return (
    <div>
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
                      src="../images/logo.png"
                      srcSet="/demo2/images/logo2x.png 2x"
                      alt="logo"
                    />
                    <img
                      className="logo-dark logo-img"
                      src="../images/logo-dark.png"
                      srcSet="/demo2/images/logo-dark2x.png 2x"
                      alt="logo-dark"
                    />
                    <img
                      className="logo-small logo-img logo-img-small"
                      src="../images/logo-small.png"
                      srcSet="/demo2/images/logo-small2x.png 2x"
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
                        <a href="index.html" className="nk-menu-link">
                          <span className="nk-menu-icon">
                            <em className="icon ni ni-dashboard-fill"></em>
                          </span>
                          <span className="nk-menu-text">Dashboard</span>
                        </a>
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
                            <a href="category.html" className="nk-menu-link">
                              <span className="nk-menu-text">Catagories</span>
                            </a>
                          </li>
                          <li className="nk-menu-item">
                            <a href="courses.html" className="nk-menu-link">
                              <span className="nk-menu-text">Course List</span>
                            </a>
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
                            <a
                              href="instructor-dashborad.html"
                              className="nk-menu-link"
                            >
                              <span className="nk-menu-text">
                                Instructor Overview
                              </span>
                            </a>
                          </li>
                          <li className="nk-menu-item">
                            <a
                              href="instructor-list.html"
                              className="nk-menu-link"
                            >
                              <span className="nk-menu-text">
                                Instructor List
                              </span>
                            </a>
                          </li>
                          <li className="nk-menu-item">
                            <a
                              href="instructor-details.html"
                              className="nk-menu-link"
                            >
                              <span className="nk-menu-text">
                                Instructor Details
                              </span>
                            </a>
                          </li>
                          <li className="nk-menu-item">
                            <a
                              href="instructor-payment.html"
                              className="nk-menu-link"
                            >
                              <span className="nk-menu-text">
                                Instructor Payment
                              </span>
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="nk-menu-item">
                        <a href="students.html" className="nk-menu-link">
                          <span className="nk-menu-icon">
                            <em className="icon ni ni-users-fill"></em>
                          </span>
                          <span className="nk-menu-text">Students</span>
                        </a>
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
                            <a
                              href="enroll-history.html"
                              className="nk-menu-link"
                            >
                              <span className="nk-menu-text">
                                Enroll History
                              </span>
                            </a>
                          </li>
                          <li className="nk-menu-item">
                            <a
                              href="enroll-student.html"
                              className="nk-menu-link"
                            >
                              <span className="nk-menu-text">
                                Enroll a Student
                              </span>
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="nk-menu-item">
                        <a href="message.html" className="nk-menu-link">
                          <span className="nk-menu-icon">
                            <em className="icon ni ni-chat-fill"></em>
                          </span>
                          <span className="nk-menu-text">Messages</span>
                        </a>
                      </li>
                      <li className="nk-menu-item">
                        <a href="admin-profile.html" className="nk-menu-link">
                          <span className="nk-menu-icon">
                            <em className="icon ni ni-account-setting-fill"></em>
                          </span>
                          <span className="nk-menu-text">Admin profile</span>
                        </a>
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
                            <a
                              href="student-invoice-list.html"
                              className="nk-menu-link"
                            >
                              <span className="nk-menu-text">Invoice List</span>
                            </a>
                          </li>
                          <li className="nk-menu-item">
                            <a
                              href="student-invoice-details.html"
                              className="nk-menu-link"
                            >
                              <span className="nk-menu-text">
                                Invoice Details
                              </span>
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="nk-menu-item">
                        <a href="settings.html" className="nk-menu-link">
                          <span className="nk-menu-icon">
                            <em className="icon ni ni-setting-alt-fill"></em>
                          </span>
                          <span className="nk-menu-text">Settings</span>
                        </a>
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
                          srcSet="/demo2/images/logo2x.png 2x"
                          alt="logo"
                        />
                        <img
                          className="logo-dark logo-img"
                          src="../images/logo-dark.png"
                          srcSet="/demo2/images/logo-dark2x.png 2x"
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
                                  <span className="language-name">
                                    Français
                                  </span>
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
                                        <div className="name">
                                          Iliash Hossain
                                        </div>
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
                                          Hi, I am Ishtiyak, can you help me
                                          with this problem ?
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
                                        <div className="name">
                                          George Philips
                                        </div>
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
                                        <div className="name">
                                          Softnio Group
                                        </div>
                                        <span className="time">27 Mar</span>
                                      </div>
                                      <div className="chat-context">
                                        <div className="text">
                                          You: I just bought a new computer but
                                          i am having some problem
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
                                          You: I just bought a new computer but
                                          i am having some problem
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
                                  <a href="admin-profile.html">
                                    <em className="icon ni ni-user-alt"></em>
                                    <span>View Profile</span>
                                  </a>
                                </li>
                                <li>
                                  <a href="admin-profile-setting.html">
                                    <em className="icon ni ni-setting-alt"></em>
                                    <span>Account Setting</span>
                                  </a>
                                </li>
                                <li>
                                  <a href="admin-profile-activity.html">
                                    <em className="icon ni ni-activity-alt"></em>
                                    <span>Login Activity</span>
                                  </a>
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
                      <div className="nk-block-head">
                        <div className="nk-block-head-content">
                          <h3 className="nk-block-title page-title">
                            Instructor/
                            <strong className="text-primary small">
                              Abu Bin Ishtiyak
                            </strong>
                          </h3>
                        </div>
                      </div>
                      <div className="nk-block nk-block-lg">
                        <div className="card card-stretch">
                          <ul className="nav nav-tabs nav-tabs-mb-icon nav-tabs-card">
                            <li className="nav-item">
                              <a
                                className="nav-link active"
                                data-bs-toggle="tab"
                                href="#personal-info"
                              >
                                <em className="icon ni ni-user-circle-fill"></em>
                                <span>Personal information</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a
                                className="nav-link"
                                data-bs-toggle="tab"
                                href="#profile-overview"
                              >
                                <em className="icon ni ni-eye-fill"></em>
                                <span>Overview</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a
                                className="nav-link"
                                data-bs-toggle="tab"
                                href="#profile-courses"
                              >
                                <em className="icon ni ni-book-fill"></em>
                                <span>Courses</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a
                                className="nav-link"
                                data-bs-toggle="tab"
                                href="#profile-review"
                              >
                                <em className="icon ni ni-thumbs-up"></em>
                                <span>Review</span>
                              </a>
                            </li>
                            <li className="nav-item nav-item-trigger">
                              <a href="#" className="btn btn-icon btn-trigger">
                                <em className="icon ni ni-edit"></em>
                              </a>
                            </li>
                          </ul>
                          <div className="card-inner">
                            <div className="tab-content">
                              <div
                                className="tab-pane active"
                                id="personal-info"
                              >
                                <div className="nk-block">
                                  <div className="profile-ud-list">
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Title
                                        </span>
                                        <span className="profile-ud-value">
                                          Mr.
                                        </span>
                                      </div>
                                    </div>
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Full Name
                                        </span>
                                        <span className="profile-ud-value">
                                          Abu Bin Ishtiyak
                                        </span>
                                      </div>
                                    </div>
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Date of Birth
                                        </span>
                                        <span className="profile-ud-value">
                                          10 Aug, 1980
                                        </span>
                                      </div>
                                    </div>
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Surname
                                        </span>
                                        <span className="profile-ud-value">
                                          IO
                                        </span>
                                      </div>
                                    </div>
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Mobile Number
                                        </span>
                                        <span className="profile-ud-value">
                                          +811 758-756433
                                        </span>
                                      </div>
                                    </div>
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Email Address
                                        </span>
                                        <span className="profile-ud-value">
                                          info@softnio.com
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="nk-block">
                                  <div className="nk-block-head nk-block-head-line">
                                    <h6 className="title overline-title text-base">
                                      Additional Information
                                    </h6>
                                  </div>
                                  <div className="profile-ud-list">
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Joining Date
                                        </span>
                                        <span className="profile-ud-value">
                                          08-16-2018 09:04PM
                                        </span>
                                      </div>
                                    </div>
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Reg Method
                                        </span>
                                        <span className="profile-ud-value">
                                          Email
                                        </span>
                                      </div>
                                    </div>
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Country
                                        </span>
                                        <span className="profile-ud-value">
                                          United State
                                        </span>
                                      </div>
                                    </div>
                                    <div className="profile-ud-item">
                                      <div className="profile-ud wider">
                                        <span className="profile-ud-label">
                                          Nationality
                                        </span>
                                        <span className="profile-ud-value">
                                          United State
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="nk-divider divider md"></div>
                                <div className="nk-block">
                                  <div className="nk-block-head nk-block-head-sm nk-block-between">
                                    <h5 className="title">Admin Note</h5>
                                    <a href="#" className="link link-sm">
                                      + Add Note
                                    </a>
                                  </div>
                                  <div className="bq-note">
                                    <div className="bq-note-item">
                                      <div className="bq-note-text">
                                        <p>
                                          Aproin at metus et dolor tincidunt
                                          feugiat eu id quam. Pellentesque
                                          habitant morbi tristique senectus et
                                          netus et malesuada fames ac turpis
                                          egestas. Aenean sollicitudin non nunc
                                          vel pharetra.
                                        </p>
                                      </div>
                                      <div className="bq-note-meta">
                                        <span className="bq-note-added">
                                          Added on
                                          <span className="date">
                                            November 18, 2019
                                          </span>
                                          at{" "}
                                          <span className="time">5:34 PM</span>
                                        </span>
                                        <span className="bq-note-sep sep">
                                          |
                                        </span>
                                        <span className="bq-note-by">
                                          By <span>Softnio</span>
                                        </span>
                                        <a
                                          href="#"
                                          className="link link-sm link-danger"
                                        >
                                          Delete Note
                                        </a>
                                      </div>
                                    </div>
                                    <div className="bq-note-item">
                                      <div className="bq-note-text">
                                        <p>
                                          Aproin at metus et dolor tincidunt
                                          feugiat eu id quam. Pellentesque
                                          habitant morbi tristique senectus et
                                          netus et malesuada fames ac turpis
                                          egestas. Aenean sollicitudin non nunc
                                          vel pharetra.
                                        </p>
                                      </div>
                                      <div className="bq-note-meta">
                                        <span className="bq-note-added">
                                          Added on
                                          <span className="date">
                                            November 18, 2019
                                          </span>
                                          at{" "}
                                          <span className="time">5:34 PM</span>
                                        </span>
                                        <span className="bq-note-sep sep">
                                          |
                                        </span>
                                        <span className="bq-note-by">
                                          By <span>Softnio</span>
                                        </span>
                                        <a
                                          href="#"
                                          className="link link-sm link-danger"
                                        >
                                          Delete Note
                                        </a>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="tab-pane" id="profile-overview">
                                <div className="nk-block-head nk-block-head-md">
                                  <div className="nk-block-between">
                                    <div className="nk-block-head-content">
                                      <h5 className="nk-block-title">
                                        Profile Overview
                                      </h5>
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
                                                        <span>
                                                          Last 30 Days
                                                        </span>
                                                      </a>
                                                    </li>
                                                    <li>
                                                      <a href="#">
                                                        <span>
                                                          Last 6 Months
                                                        </span>
                                                      </a>
                                                    </li>
                                                    <li>
                                                      <a href="#">
                                                        <span>
                                                          Last 1 Years
                                                        </span>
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
                                </div>
                                <div className="nk-block">
                                  <div className="row g-gs">
                                    <div className="col-xxl-8 col-lg-12">
                                      <div className="card card-full card-bordered border-light">
                                        <div className="nk-ecwg nk-ecwg5">
                                          <div className="card-inner">
                                            <div className="card-title-group align-start pb-3 g-2">
                                              <div className="card-title">
                                                <h6 className="title">
                                                  Total Earning
                                                </h6>
                                              </div>
                                              <div className="card-tools">
                                                <em
                                                  className="card-hint icon ni ni-help"
                                                  data-bs-toggle="tooltip"
                                                  data-bs-placement="left"
                                                  title="Revenu of this month"
                                                ></em>
                                              </div>
                                            </div>
                                            <div className="data-group">
                                              <div className="data">
                                                <div className="title">
                                                  Monthly
                                                </div>
                                                <div className="amount amount-sm">
                                                  9.28K
                                                </div>
                                                <div className="change up">
                                                  <em className="icon ni ni-arrow-long-up"></em>
                                                  4.63%
                                                </div>
                                              </div>
                                              <div className="data">
                                                <div className="title">
                                                  Weekly
                                                </div>
                                                <div className="amount amount-sm">
                                                  2.69K
                                                </div>
                                                <div className="change down">
                                                  <em className="icon ni ni-arrow-long-down"></em>
                                                  1.92%
                                                </div>
                                              </div>
                                              <div className="data">
                                                <div className="title">
                                                  Daily (Avg)
                                                </div>
                                                <div className="amount amount-sm">
                                                  0.94K
                                                </div>
                                                <div className="change up">
                                                  <em className="icon ni ni-arrow-long-up"></em>
                                                  3.45%
                                                </div>
                                              </div>
                                            </div>
                                            <div className="nk-ecwg5-ck">
                                              <canvas
                                                className="lms-line-chart-s4"
                                                id="storeVisitors"
                                              ></canvas>
                                            </div>
                                            <div className="chart-label-group">
                                              <div className="chart-label">
                                                01 Jul, 2020
                                              </div>
                                              <div className="chart-label">
                                                30 Jul, 2020
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="col-xxl-4">
                                      <div className="row g-gs">
                                        <div className="col-xxl-12 col-md-6">
                                          <div className="card card-full card-bordered border-light">
                                            <div className="nk-ecwg nk-ecwg3">
                                              <div className="card-inner pb-2">
                                                <div className="card-title-group">
                                                  <div className="card-title">
                                                    <h6 className="title">
                                                      <a href="#">
                                                        Active Students
                                                      </a>
                                                    </h6>
                                                  </div>
                                                </div>
                                                <div className="data">
                                                  <div className="data-group">
                                                    <div className="amount">
                                                      329
                                                    </div>
                                                    <div className="info text-end">
                                                      <span className="change up text-danger">
                                                        <em className="icon ni ni-arrow-long-up"></em>
                                                        4.63%
                                                      </span>
                                                      <br />
                                                      <span>vs. last week</span>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="nk-ck-wrap mt-auto overflow-hidden rounded-bottom">
                                                <div className="nk-ecwg3-ck">
                                                  <canvas
                                                    className="lms-line-chart-s1"
                                                    id="activeStudents"
                                                  ></canvas>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-xxl-12 col-md-6">
                                          <div className="card card-full card-bordered border-light">
                                            <div className="nk-ecwg nk-ecwg3">
                                              <div className="card-inner pb-2">
                                                <div className="card-title-group">
                                                  <div className="card-title">
                                                    <h6 className="title">
                                                      <a href="#">
                                                        New Enrolment
                                                      </a>
                                                    </h6>
                                                  </div>
                                                </div>
                                                <div className="data">
                                                  <div className="data-group">
                                                    <div className="amount">
                                                      194
                                                    </div>
                                                    <div className="info text-end">
                                                      <span className="change up text-danger">
                                                        <em className="icon ni ni-arrow-long-up"></em>
                                                        4.63%
                                                      </span>
                                                      <br />
                                                      <span>vs. Yesterday</span>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="nk-ck-wrap mt-auto overflow-hidden rounded-bottom">
                                                <div className="nk-ecwg3-ck">
                                                  <canvas
                                                    className="lms-line-chart-s1"
                                                    id="newStudents"
                                                  ></canvas>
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
                              <div className="tab-pane" id="profile-courses">
                                <div className="nk-tb-list border border-light rounded overflow-hidden is-compact">
                                  <div className="nk-tb-item nk-tb-head">
                                    <div className="nk-tb-col">
                                      <span className="lead-text">#</span>
                                    </div>
                                    <div className="nk-tb-col">
                                      <span className="lead-text">
                                        Courses List
                                      </span>
                                    </div>
                                    <div className="nk-tb-col">
                                      <span className="lead-text d-none d-sm-inline">
                                        Status
                                      </span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <span className="lead-text">&nbsp;</span>
                                    </div>
                                  </div>
                                  <div className="nk-tb-item">
                                    <div className="nk-tb-col">1</div>
                                    <div className="nk-tb-col">
                                      Learn Android Development with project
                                    </div>
                                    <div className="nk-tb-col">
                                      <span className="badge badge-dot badge-dot-xs bg-success">
                                        Active
                                      </span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <ul className="nk-tb-actions gx-1">
                                        <li>
                                          <a
                                            href="#"
                                            className="btn btn-sm btn-icon btn-trigger me-n1"
                                          >
                                            <em className="icon ni ni-trash-alt text-danger"></em>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="nk-tb-item">
                                    <div className="nk-tb-col">2</div>
                                    <div className="nk-tb-col">
                                      Learn Android Development with project
                                    </div>
                                    <div className="nk-tb-col">
                                      <span className="badge badge-dot badge-dot-xs bg-warning">
                                        Pending
                                      </span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <ul className="nk-tb-actions gx-1">
                                        <li>
                                          <a
                                            href="#"
                                            className="btn btn-sm btn-icon btn-trigger me-n1"
                                          >
                                            <em className="icon ni ni-trash-alt text-danger"></em>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="nk-tb-item">
                                    <div className="nk-tb-col">3</div>
                                    <div className="nk-tb-col">
                                      Learn Android Development with project
                                    </div>
                                    <div className="nk-tb-col">
                                      <span className="badge badge-dot badge-dot-xs bg-danger">
                                        Canceled
                                      </span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <ul className="nk-tb-actions gx-1">
                                        <li>
                                          <a
                                            href="#"
                                            className="btn btn-sm btn-icon btn-trigger me-n1"
                                          >
                                            <em className="icon ni ni-trash-alt text-danger"></em>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="tab-pane" id="profile-review">
                                <div className="nk-tb-list border border-light rounded overflow-hidden">
                                  <div className="nk-tb-item nk-tb-head">
                                    <div className="nk-tb-col nk-tb-col-check">
                                      <div className="custom-control custom-control-sm custom-checkbox notext">
                                        <input
                                          type="checkbox"
                                          className="custom-control-input"
                                          id="uid"
                                        />
                                        <label
                                          className="custom-control-label"
                                          for="uid"
                                        ></label>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col">
                                      <span className="lead-text">Student</span>
                                    </div>
                                    <div className="nk-tb-col tb-col-sm">
                                      <span className="lead-text">
                                        Course name
                                      </span>
                                    </div>
                                    <div className="nk-tb-col tb-col-md">
                                      <span className="lead-text">Rating</span>
                                    </div>
                                    <div className="nk-tb-col tb-col-lg">
                                      <span className="lead-text">Review</span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <ul className="nk-tb-actions gx-1 my-n1">
                                        <li>
                                          <div className="drodown">
                                            <a
                                              href="#"
                                              className="dropdown-toggle btn btn-sm btn-icon btn-trigger me-n1"
                                              data-bs-toggle="dropdown"
                                            >
                                              <em className="icon ni ni-more-h"></em>
                                            </a>
                                            <div className="dropdown-menu dropdown-menu-end">
                                              <ul className="link-list-opt no-bdr">
                                                <li>
                                                  <a href="#">
                                                    <em className="icon ni ni-mail"></em>
                                                    <span>
                                                      Send Email to All
                                                    </span>
                                                  </a>
                                                </li>
                                                <li>
                                                  <a href="#">
                                                    <em className="icon ni ni-na"></em>
                                                    <span>
                                                      Suspend Selected
                                                    </span>
                                                  </a>
                                                </li>
                                                <li>
                                                  <a href="#">
                                                    <em className="icon ni ni-trash"></em>
                                                    <span>Delete All</span>
                                                  </a>
                                                </li>
                                              </ul>
                                            </div>
                                          </div>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="nk-tb-item">
                                    <div className="nk-tb-col nk-tb-col-check">
                                      <div className="custom-control custom-control-sm custom-checkbox notext">
                                        <input
                                          type="checkbox"
                                          className="custom-control-input"
                                          id="uid1"
                                        />
                                        <label
                                          className="custom-control-label"
                                          for="uid1"
                                        ></label>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col">
                                      <div className="user-card">
                                        <div className="user-avatar bg-primary">
                                          <span>AB</span>
                                        </div>
                                        <div className="user-info">
                                          <span className="tb-lead">
                                            Abu Bin Ishtiyak
                                          </span>
                                          <span>info@softnio.com</span>
                                          <ul className="d-flex d-md-none text-warning">
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                          </ul>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col tb-col-sm">
                                      <span>UI/UX Design with Adobe XD</span>
                                    </div>
                                    <div className="nk-tb-col tb-col-md">
                                      <ul className="d-flex text-warning">
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                      </ul>
                                    </div>
                                    <div className="nk-tb-col tb-col-lg">
                                      <span>
                                        The instructor was very knowledgable,
                                        worked at a good peace.
                                      </span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <ul className="nk-tb-actions gx-1">
                                        <li>
                                          <a
                                            href="#"
                                            className="btn btn-sm btn-icon btn-trigger me-n1"
                                          >
                                            <em className="icon ni ni-trash-alt text-danger"></em>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="nk-tb-item">
                                    <div className="nk-tb-col nk-tb-col-check">
                                      <div className="custom-control custom-control-sm custom-checkbox notext">
                                        <input
                                          type="checkbox"
                                          className="custom-control-input"
                                          id="uid7"
                                        />
                                        <label
                                          className="custom-control-label"
                                          for="uid7"
                                        ></label>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col">
                                      <div className="user-card">
                                        <div className="user-avatar bg-warning">
                                          <span>VL</span>
                                        </div>
                                        <div className="user-info">
                                          <span className="tb-lead">
                                            Victoria Lynch
                                          </span>
                                          <span>victoria@example.com</span>
                                          <ul className="d-flex d-md-none text-warning">
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                          </ul>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col tb-col-sm">
                                      <span>UI/UX Design with Adobe XD</span>
                                    </div>
                                    <div className="nk-tb-col tb-col-md">
                                      <ul className="d-flex text-warning">
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                      </ul>
                                    </div>
                                    <div className="nk-tb-col tb-col-lg">
                                      <span>
                                        I will highly recommend this type of
                                        instructor.
                                      </span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <ul className="nk-tb-actions gx-1">
                                        <li>
                                          <a
                                            href="#"
                                            className="btn btn-sm btn-icon btn-trigger me-n1"
                                          >
                                            <em className="icon ni ni-trash-alt text-danger"></em>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="nk-tb-item">
                                    <div className="nk-tb-col nk-tb-col-check">
                                      <div className="custom-control custom-control-sm custom-checkbox notext">
                                        <input
                                          type="checkbox"
                                          className="custom-control-input"
                                          id="uid8"
                                        />
                                        <label
                                          className="custom-control-label"
                                          for="uid8"
                                        ></label>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col">
                                      <div className="user-card">
                                        <div className="user-avatar bg-success">
                                          <span>PN</span>
                                        </div>
                                        <div className="user-info">
                                          <span className="tb-lead">
                                            Patrick Newman
                                          </span>
                                          <span>patrick@example.com</span>
                                          <ul className="d-flex d-md-none text-warning">
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                          </ul>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col tb-col-sm">
                                      <span>
                                        Learn Android Development with project
                                      </span>
                                    </div>
                                    <div className="nk-tb-col tb-col-md">
                                      <ul className="d-flex text-warning">
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                      </ul>
                                    </div>
                                    <div className="nk-tb-col tb-col-lg">
                                      <span>
                                        I look forward to taking more
                                        classNamees from here.
                                      </span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <ul className="nk-tb-actions gx-1">
                                        <li>
                                          <a
                                            href="#"
                                            className="btn btn-sm btn-icon btn-trigger me-n1"
                                          >
                                            <em className="icon ni ni-trash-alt text-danger"></em>
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                  <div className="nk-tb-item">
                                    <div className="nk-tb-col nk-tb-col-check">
                                      <div className="custom-control custom-control-sm custom-checkbox notext">
                                        <input
                                          type="checkbox"
                                          className="custom-control-input"
                                          id="uid9"
                                        />
                                        <label
                                          className="custom-control-label"
                                          for="uid9"
                                        ></label>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col">
                                      <div className="user-card">
                                        <div className="user-avatar">
                                          <img
                                            src="../images/avatar/d-sm.jpg"
                                            alt=""
                                          />
                                        </div>
                                        <div className="user-info">
                                          <span className="tb-lead">
                                            Jane Harris
                                          </span>
                                          <span>harris@example.com</span>
                                          <ul className="d-flex d-md-none text-warning">
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                            <li>
                                              <em className="icon ni ni-star-fill"></em>
                                            </li>
                                          </ul>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="nk-tb-col tb-col-sm">
                                      <span>
                                        Learn Android Development with project
                                      </span>
                                    </div>
                                    <div className="nk-tb-col tb-col-md">
                                      <ul className="d-flex text-warning">
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                        <li>
                                          <em className="icon ni ni-star-fill"></em>
                                        </li>
                                      </ul>
                                    </div>
                                    <div className="nk-tb-col tb-col-lg">
                                      <span>
                                        This was my first time it far exceeded
                                        my expectations.
                                      </span>
                                    </div>
                                    <div className="nk-tb-col nk-tb-col-tools">
                                      <ul className="nk-tb-actions gx-1">
                                        <li>
                                          <a
                                            href="#"
                                            className="btn btn-sm btn-icon btn-trigger me-n1"
                                          >
                                            <em className="icon ni ni-trash-alt text-danger"></em>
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
                                  <span className="language-name">
                                    Français
                                  </span>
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
        <div className="modal fade" tabIndex="-1" role="dialog" id="region">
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
                          src="../images/flags/canada.png"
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
        <div className="modal fade" role="dialog" id="instructor-add">
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            role="document"
          >
            <div className="modal-content">
              <a href="#" className="close" data-bs-dismiss="modal">
                <em className="icon ni ni-cross-sm"></em>
              </a>
              <div className="modal-body modal-body-md">
                <h5 className="title">Add Instructor</h5>
                <form action="#" className="pt-2">
                  <div className="row gy-4">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label" for="first-name">
                          First Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="first-name"
                          placeholder="First name"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label" for="last-name">
                          Last Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="last-name"
                          placeholder="Last name"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label" for="email">
                          Email Address
                        </label>
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          placeholder="Email Address"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label" for="phone-no">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="phone-no"
                          value="+880"
                          placeholder="Phone Number"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label" for="address-l1">
                          Address Line 1
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="address-l1"
                          value="2337 Kildeer Drive"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label" for="address-line2">
                          Address Line 2
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="address-line2"
                          value=""
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label" for="address-st">
                          State
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="address-st"
                          value="Kentucky"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label" for="country">
                          Country
                        </label>
                        <select className="form-select js-select2" id="country">
                          <option>Canada</option>
                          <option>United State</option>
                          <option>United Kindom</option>
                          <option>Australia</option>
                          <option>India</option>
                          <option>Bangladesh</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <label className="form-label" for="about-instractor">
                          About Instractor
                        </label>
                        <textarea
                          className="form-control textarea-sm"
                          id="about-instractor"
                          placeholder="Discribe a little bit"
                        ></textarea>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                        <li>
                          <a href="#" className="btn btn-primary">
                            Add Instructor
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            data-bs-dismiss="modal"
                            className="link link-light"
                          >
                            Cancel
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </form>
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
              href="https://1.envato.market/e0y3g"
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
              <a href="https://dashlite.net/demo1/index.html">
                <div className="nk-demo-image bg-blue">
                  <img
                    className="bg-purple"
                    src="../../images/landing/layout-1d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-1d2x.jpg 2x"
                    alt="Demo Layout 1"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 1</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/demo2/index.html">
                <div className="nk-demo-image bg-purple">
                  <img
                    src="../../images/landing/layout-2d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-2d2x.jpg 2x"
                    alt="Demo Layout 2"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 2</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/demo3/index.html">
                <div className="nk-demo-image bg-success">
                  <img
                    src="../../images/landing/layout-3d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-3d2x.jpg 2x"
                    alt="Demo Layout 3"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 3</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/demo4/index.html">
                <div className="nk-demo-image bg-indigo">
                  <img
                    src="../../images/landing/layout-4d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-4d2x.jpg 2x"
                    alt="Demo Layout 4"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 4</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/demo5/index.html">
                <div className="nk-demo-image bg-orange">
                  <img
                    src="../../images/landing/layout-5d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-5d2x.jpg 2x"
                    alt="Demo Layout 5"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 5</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/demo6/index.html">
                <div className="nk-demo-image bg-purple">
                  <img
                    src="../../images/landing/layout-6d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-6d2x.jpg 2x"
                    alt="Demo Layout 6"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 6</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/demo7/index.html">
                <div className="nk-demo-image bg-teal">
                  <img
                    src="../../images/landing/layout-7d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-7d2x.jpg 2x"
                    alt="Demo Layout 7"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 7</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/demo8/index.html">
                <div className="nk-demo-image bg-azure">
                  <img
                    src="../../images/landing/layout-8d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-8d2x.jpg 2x"
                    alt="Demo Layout 8"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 8</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/demo9/index.html">
                <div className="nk-demo-image bg-pink">
                  <img
                    src="../../images/landing/layout-9d.jpg"
                    srcSet="https://dashlite.net/images/landing/layout-9d2x.jpg 2x"
                    alt="Demo Layout 9"
                  />
                </div>
                <span className="nk-demo-title">
                  <strong>Demo Layout 9</strong>
                </span>
              </a>
            </div>
            <div className="nk-demo-item">
              <a href="https://dashlite.net/landing/index.html">
                <div className="nk-demo-image bg-red">
                  <img
                    src="../../images/landing/main-landing.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/main-landing2x.jpg 2x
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
              <a href="https://dashlite.net/demo9/copywriter/index.html">
                <div className="nk-demo-image bg-indigo">
                  <img
                    src="../../images/landing/demo-ai-copywriter.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-ai-copywriter2x.jpg 2x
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
              <a href="https://dashlite.net/demo7/pharmacy/index.html">
                <div className="nk-demo-image bg-warning">
                  <img
                    src="../../images/landing/demo-pharmacy.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-pharmacy2x.jpg 2x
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
              <a href="https://dashlite.net/demo5/loan/index.html">
                <div className="nk-demo-image bg-purple">
                  <img
                    src="../../images/landing/demo-loan.jpg"
                    srcSet="https://dashlite.net/images/landing/demo-loan2x.jpg 2x"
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
              <a href="https://dashlite.net/demo2/ecommerce/index.html">
                <div className="nk-demo-image bg-dark">
                  <img
                    src="../../images/landing/demo-ecommerce.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-ecommerce2x.jpg 2x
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
                    srcSet="https://dashlite.net/images/landing/demo-lms2x.jpg 2x"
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
              <a href="https://dashlite.net/demo1/crm/index.html">
                <div className="nk-demo-image bg-info">
                  <img
                    src="../../images/landing/demo-crm.jpg"
                    srcSet="https://dashlite.net/images/landing/demo-crm2x.jpg 2x"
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
              <a href="https://dashlite.net/demo7/hospital/index.html">
                <div className="nk-demo-image bg-indigo">
                  <img
                    src="../../images/landing/demo-hospital.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-hospital2x.jpg 2x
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
              <a href="https://dashlite.net/demo1/hotel/index.html">
                <div className="nk-demo-image bg-pink">
                  <img
                    src="../../images/landing/demo-hotel.jpg"
                    srcSet="https://dashlite.net/images/landing/demo-hotel2x.jpg 2x"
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
              <a href="https://dashlite.net/demo3/cms/index.html">
                <div className="nk-demo-image bg-dark">
                  <img
                    src="../../images/landing/demo-cms.jpg"
                    srcSet="https://dashlite.net/images/landing/demo-cms2x.jpg 2x"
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
              <a href="https://dashlite.net/demo5/crypto/index.html">
                <div className="nk-demo-image bg-warning">
                  <img
                    src="../../images/landing/demo-buysell.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-buysell2x.jpg 2x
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
              <a href="https://dashlite.net/demo6/invest/index.html">
                <div className="nk-demo-image bg-indigo">
                  <img
                    src="../../images/landing/demo-invest.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-invest2x.jpg 2x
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
              <a href="https://dashlite.net/demo3/apps/file-manager.html">
                <div className="nk-demo-image bg-purple">
                  <img
                    src="../../images/landing/demo-file-manager.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-file-manager2x.jpg 2x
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
              <a href="https://dashlite.net/demo4/subscription/index.html">
                <div className="nk-demo-image bg-primary">
                  <img
                    src="../../images/landing/demo-subscription.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-subscription2x.jpg 2x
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
              <a href="https://dashlite.net/covid/index.html">
                <div className="nk-demo-image bg-danger">
                  <img
                    src="../../images/landing/demo-covid19.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-covid192x.jpg 2x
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
              <a href="https://dashlite.net/demo3/apps/messages.html">
                <div className="nk-demo-image bg-success">
                  <img
                    src="../../images/landing/demo-messages.jpg"
                    srcSet="
                  https://dashlite.net/images/landing/demo-messages2x.jpg 2x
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
              <a href="https://dashlite.net/demo3/apps/mailbox.html">
                <div className="nk-demo-image bg-purple">
                  <img
                    src="../../images/landing/demo-inbox.jpg"
                    srcSet="https://dashlite.net/images/landing/demo-inbox2x.jpg 2x"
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
              <a href="https://dashlite.net/demo3/apps/chats.html">
                <div className="nk-demo-image bg-purple">
                  <img
                    src="../../images/landing/demo-chats.jpg"
                    srcSet="https://dashlite.net/images/landing/demo-chats2x.jpg 2x"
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
                <div
                  className="nk-opt-item"
                  data-key="skin"
                  data-update="green"
                >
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
            href="https://softnio.com/get-early-access/"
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
          href="https://softnio.com/get-early-access/"
        >
          <div className="pmo-st-img">
            <img
              src="../../images/landing/promo-investorm.png"
              alt="Investorm"
            />
          </div>
          <div className="pmo-st-text">
            Looking for Advanced <br />
            Investment Platform?
          </div>
        </a>
        <script src="../assets/js/bundle9b70.js?ver=3.3.0"></script>
        <script src="../assets/js/scripts9b70.js?ver=3.3.0"></script>
        <script src="../assets/js/demo-settings9b70.js?ver=3.3.0"></script>
        <script src="../assets/js/charts/chart-lms9b70.js?ver=3.3.0"></script>
      </div>
    </div>
  );
}

export default Instructor_detail;
