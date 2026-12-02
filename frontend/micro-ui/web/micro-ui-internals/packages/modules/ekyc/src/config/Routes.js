import Inbox from "../components/Inbox";
import Review from "../components/Review";
import AssignEkyc from "../components/AssignEkyc";
import AdminDashboard from "../components/AdminDashboard";
import VendorDetailsCard from "../components/VendorDetailsCard";
import SupervisorDetailsCard from "../components/SupervisorDetailsCard";
import SurveyorDetailsCard from "../components/SurveyorDetailsCard";
import WorkOrder from "../pages/employee/WorkOrder";

// yeh function role (employee/citizen) leta hai aur uske hisaab se
// breadcrumb ka URL bana deta hai. Baaki sab kuch same rehta hai.
const breadcrumb = (userType, listLabel, listPath, detailLabel) => [
  { label: listLabel, path: `/digit-ui/${userType}/ekyc/${listPath}` },
  { label: detailLabel },
];

// 👇 isi function ko employee ke liye bhi call karenge, citizen ke liye bhi
export const getEkycRoutes = (userType) => [
  // ---- simple pages ----
  { path: "/inbox", component: Inbox, layout: "normal", breadcrumb: "EKYC_INBOX" },
  { path: "/review/:kno", component: Review, layout: "normal", breadcrumb: "EKYC_REVIEW" },
  { path: "/admin-dashboard", component: AdminDashboard, layout: "normal", breadcrumb: "EKYC_ADMIN_DASHBOARD" },
  // { path: "/work-order", component: WorkOrder, layout: "normal", breadcrumb: "EKYC_WORK_ORDER" },
  { path: "/work-order", component: WorkOrder, layout: "normal", breadcrumb: "EKYC_WORK_ORDER" },

  // ---- assign ----
  {
    path: ["/assign"],
    component: AssignEkyc,
    layout: "normal",
    breadcrumb: [{ label: "EKYC_ASSIGN", path: `/digit-ui/${userType}/ekyc/assign` }],
  },

  // ---- detail-card wale routes ----
  //   {
  //     path: ["/review/:kno", "/review"],
  //     component: Review,
  //     layout: "action",
  //     breadcrumb: breadcrumb(userType, "EKYC_INBOX", "inbox:kno", "EKYC_REVIEW"),
  //   },
  {
    path: ["/vendors/:vendorId", "/vendors"],
    component: VendorDetailsCard,
    layout: "normal",
    breadcrumb: breadcrumb(userType, "EKYC_VENDORS", "admin-dashboard", "EKYC_VENDOR_DETAILS"),
  },
  {
    path: ["/supervisor-dashboard/:id", "/supervisor-dashboard"],
    component: SupervisorDetailsCard,
    layout: "action",
    breadcrumb: breadcrumb(userType, "EKYC_SUPERVISOR_DASHBOARD", "supervisor-dashboard:id", "EKYC_SUPERVISOR_DETAILS"),
  },
  {
    path: ["/surveyor-dashboard/:id", "/surveyor-dashboard"],
    component: SurveyorDetailsCard,
    layout: "action",
    breadcrumb: breadcrumb(userType, "EKYC_SURVEYOR_DASHBOARD", "surveyor-dashboard/:id", "EKYC_SURVEYOR_DETAILS"),
  },
];

// dono role ke liye ready-made arrays — jaha jaruratho wahi import karo
export const ekycRoutes = getEkycRoutes("employee"); // employee ke liye
export const citizenEkycRoutes = getEkycRoutes("citizen"); // citizen ke liye
