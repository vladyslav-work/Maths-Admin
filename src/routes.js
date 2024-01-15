import { Navigate, useRoutes } from 'react-router-dom';
import Cookies from 'universal-cookie';

import UserPage from './pages/users/UserPage';
import TeacherPage from './pages/teacher/TeacherPage';
import ContactPage from './pages/contact/ContactPage';

import LoginPage from './pages/LoginPage';
import Page404 from './pages/Page404';
import Dashboard from './components/Dashboard';
import NewTeacher from './pages/teacher/NewTeacher';
import UpdateTeacher from './pages/teacher/UpdateTeacher';
import UpdateUser from './pages/users/UpdateUser';
import RegisterPage from './pages/RegisterPage';
import ContactDetails from './pages/contact/ContactDetails';
import AddNewUser from './pages/users/AddNewUser';
import ChangePassword from './pages/ChangePassword';

// ----------------------------------------------------------------------



export default function Router() {
  const cookies = new Cookies();
  const token = cookies.get('admin_token');

  console.log('admin_token', token, cookies);

  const routes = useRoutes([
    {
      path: '/',
      element: token ? <Dashboard /> : <Navigate to="/login" />,
      children: [
        { element: <Navigate to="/class" />, index: true },
        {
          path: '/user',
          element: <UserPage />,
        },
        {
          path: '/user/newUser',
          element: <AddNewUser />,
        },
        {
          path: '/user/updateUser/:id',
          element: <UpdateUser />,
        },
        {
          path: '/changePassword',
          element: <ChangePassword />,
        },
        {
          path: '/teacher',
          element: <TeacherPage />,
        },
        {
          path: '/teacher/newTeacher',
          element: <NewTeacher />,
        },
        {
          path: '/teacher/updateTeacher/:id',
          element: <UpdateTeacher />,
        },
        {
          path: '/contact',
          element: <ContactPage />,
        },
        {
          path: '/contact/details/:id',
          element: <ContactDetails />,
        },
      ],
    },

    {
      path: '/login',
      element: token ? <Navigate to="/class" /> : <LoginPage />,
    },
    // {
    //   path: '/register',
    //   element: <RegisterPage />,
    // },
    {
      element: <Dashboard />,
      children: [
        { element: <Navigate to="/class" />, index: true },
        { path: '404', element: <Page404 /> },
        { path: '*', element: <Navigate to="/404" /> },
      ],
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },

    // {
    //   children: [
    //     { element: <Navigate to="/user" />, index: true },
    //     { path: '404', element: <Page404 /> },
    //     { path: '*', element: <Navigate to="/404" /> },
    //   ],
    // },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ]);

  return routes;
}
