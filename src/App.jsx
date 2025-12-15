import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Index from "./page/Index";
import Admin_profile from "./page/Admin_profile";
import Admin_Profile_notificatio from "./page/Admin_Profile_notificatio";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Student from "./page/Student";
// import Message from "./page/Message";/
import Setting from "./page/Setting";
import Catogories from "./page/Catogories";
import Course from "./page/Course";
import Instructor_overview from "./page/Instructor_overview";
import Instroctor_list from "./page/Instroctor_list";
import Instructor_detail from "./page/Instructor_detail";
import Instructo_payment from "./page/Instructo_payment";
import Enroll_history from "./page/Enroll_history";
import Enroll_student from "./page/Enroll_student";
import Invoic_list from "./page/Invoic_list";
import Invoic_detail from "./page/Invoic_detail";
import Message from "./page/Message";
import Admin_profile_setting from "./page/Admin_profile_setting";
import Admin_profile_activity from "./page/Admin_profile_activity";
import LoginPage from "./LoginPage";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashbord" element={<Index />} />
        <Route path="/admin_profile" element={<Admin_profile />} />
        <Route
          path="/admin_profile_setting"
          element={<Admin_profile_setting />}
        />
        <Route
          path="/admin_profile_activity"
          element={<Admin_profile_activity />}
        />
        <Route path="/student" element={<Student />} />
        <Route path="/setting" element={<Setting />} />
        <Route path="/catogories" element={<Catogories />} />
        <Route path="/course_list" element={<Course />} />
        <Route path="/instructor_overview" element={<Instructor_overview />} />
        <Route path="/intructor_list" element={<Instroctor_list />} />
        <Route path="/intructor_detail" element={<Instructor_detail />} />
        <Route path="/instructor_payment" element={<Instructo_payment />} />
        <Route path="/enroll_hist" element={<Enroll_history />} />
        <Route path="/enroll_student" element={<Enroll_student />} />
        <Route path="/invoic_list" element={<Invoic_list />} />
        <Route path="/invoic_detail" element={<Invoic_detail />} />
        <Route path="/messages" element={<Message />} />
      </Routes>

      <Index />
    </div>
  );
}

export default App;
