import './App.css';
import Home from './components/home/Home';
import {BrowserRouter, Route,Routes} from 'react-router-dom'
import Login from './components/home/Login';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './components/admin/Dashboard';
import Employee from './components/admin/Employee';
import AddEmployee from './components/admin/AddEmployee';
import EditEmployee from './components/admin/EditEmployee';
import Client from './components/admin/Client';
import EditClient from './components/admin/EditClient';
import Project from './components/admin/Project';
import EditProject from './components/admin/EditProject';
import Bugsheet from './components/admin/Bugsheet';
import AddBugsheet from './components/admin/AddBugsheet';
import EditBug from './components/admin/EditBug';
import BugChangeImage from './components/admin/BugChangeImage';
import BugSchedule from './components/admin/BugSchedule';
import SchEdit from './components/admin/SchEdit';
import Task from './components/admin/Task';
import EditTask from './components/admin/EditTask';
import ClientLayout from './components/client/ClientLayout';
import ClientDash from './components/client/ClientDash';
import Profile from './components/client/Profile';
import ProfileEdit from './components/client/ProfileEdit';
import Bugs from './components/client/Bugs';
import BugsAdd from './components/client/BugsAdd';
import BugEdit from './components/client/BugEdit';
import EmployeeLayout from './components/employee/EmployeeLayout';
import EmpDash from './components/employee/EmpDash';
import EmpProfile from './components/employee/EmpProfile';
import EmpProfileEdit from './components/employee/EmpProfileEdit';
import NewTask from './components/employee/NewTask';
import ChangeStatus from './components/employee/ChangeStatus';
import RunningTask from './components/employee/RunningTask';
import CompletedTask from './components/employee/CompletedTask';
import ChangeImage from './components/employee/ChangeImage';
import ChangePassword from './components/admin/ChangePassword';
import ChangePass from './components/client/ChangePass';
import EditPassword from './components/employee/EditPassword';
import BugReport from './components/employee/BugReport';
import BugReportEdit from './components/employee/BugReportEdit';
import Logout from './components/home/Logout';
import BugReportView from './components/admin/BugReportView';
import CompletedBug from './components/admin/CompletedBug';
import Payment from './components/admin/Payment';
import Completed from './components/client/Completed';
import PayNow from './components/client/PayNow';
import PaymentDetails from './components/admin/PaymentDetails';

function App() {
  return (
   <BrowserRouter>
   <Routes>
    {/* home */}
    <Route path='/' element={<Home/>}></Route>
    <Route path='/login' element={<Login/>}></Route>


{/* admin */}
    <Route path='/admin' element={<AdminLayout/>}>
    <Route index  element={<Dashboard/>}></Route>

    <Route path='employee' element={<Employee/>}></Route>
    <Route path="employee/add_employee" element={<AddEmployee />} />
    <Route path="employee/edit_emp/:id" element={<EditEmployee />} />

    <Route path="client" element={<Client/>} />
    <Route path="client/editCl/:id" element={<EditClient/>} />

    <Route path="project" element={<Project/>} />
    <Route path="project/editProj/:id" element={<EditProject/>} />

    <Route path="bugsheet" element={<Bugsheet/>} />
    <Route path='bugsheet/add_bugsheet' element={<AddBugsheet/>}></Route>
    <Route path="bugsheet/edit_bugsheet/:id" element={<EditBug/>} />
    <Route path="bugsheet/editImage/:id" element={<BugChangeImage/>} />

    <Route path='bugschedule' element={<BugSchedule/>}/>
    <Route path='bugschedule/edit_schedules/:id' element={<SchEdit/>}/>

    <Route path='task' element={<Task/>}/>
    <Route path='task/editTask/:id' element={<EditTask/>}></Route>
    <Route path='change_password/:email' element={<ChangePassword/>}/>
    <Route path='bugReport_view' element={<BugReportView/>}/>
    <Route path='completed_bug' element={<CompletedBug/>}/>
    <Route path='completed_bug/payNow/:bugId' element={<Payment/>}/>
    <Route path='payment_details' element={<PaymentDetails/>}/>

    </Route>

    {/* client .....................................................*/}
    <Route path='/client' element={<ClientLayout/>}>
    <Route index element={<ClientDash/>}></Route>
    <Route path='profile' element={<Profile/>}></Route>
    <Route path='profile/edit_profile/:email' element={<ProfileEdit/>}/>
    <Route path='bug_sheet' element={<Bugs/>}/>
    <Route path='bug_sheet/add_bugs' element={<BugsAdd/>}/>
    <Route path='bug_sheet/edit_bugs/:id' element={<BugEdit/>}/>
    <Route path='change_pass/:email' element={<ChangePass/>}/>
    <Route path='completed'element={<Completed/>}/>
    <Route path='completed/paynow/:bugId' element={<PayNow/>}/>

    </Route>

    {/* employee ..................................................... */}
    <Route path='employee' element={<EmployeeLayout/>}>
    <Route index element={<EmpDash/>}/>
    <Route path='profile' element={<EmpProfile/>}/>
    <Route path='profile/edit_profile/:email' element={<EmpProfileEdit/>}/>
    <Route path='new_task' element={<NewTask/>}/>
    <Route path='/employee/update_status/:id' element={<ChangeStatus/>}/>
    <Route path='running_task' element={<RunningTask/>}/>
    <Route path='completed_task' element={<CompletedTask/>}/>
    <Route path='/employee/running_task/editImage/:id' element={<ChangeImage/>}/> 
    <Route path='update_pass/:email' element={<EditPassword/>}/>
    <Route path='bug_report' element={<BugReport/>}/>
    <Route path='bug_report/edit_report/:id' element={<BugReportEdit/>}/>


    
    </Route>
    <Route path='logout' element={<Logout/>}/>
   </Routes>
   </BrowserRouter>
  );
}

export default App;
