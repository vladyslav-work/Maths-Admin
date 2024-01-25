import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// routes
import Router from './routes';
// theme
import ThemeProvider from './theme';
// components
import ScrollToTop from './components/scroll-to-top';
import { useEffect } from 'react';
import Cookies from 'universal-cookie';
import jwtDecode from 'jwt-decode';
import { useDispatch } from 'react-redux';
import { login } from './store/mainReducer';
import { fetchContacts, fetchPayments, fetchProfiles, fetchUsers } from './store/data/dataAsyncThunks';

// ----------------------------------------------------------------------

export default function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const cookies = new Cookies()
    const token = cookies.get('admin_token')
    if(token){
      try {
        const decoded = jwtDecode(token)
        if(decoded._id) {
          dispatch(login(decoded))
          dispatch(fetchUsers())
          dispatch(fetchProfiles())
          dispatch(fetchPayments())
          dispatch(fetchContacts())
        }
        
      } catch (error) {
        console.log(error);
      }
    }
  }, [dispatch])

  return (
    <ThemeProvider>
      <ScrollToTop />
      <Router />
      <ToastContainer
        position="top-right"
        autoClose={1000}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </ThemeProvider>
  );
}
