
import AddIncident from './pages/AddIncident';
import Home from './pages/Home'
import Login from "./pages/Login";
import Register from "./pages/Register";

export default [
    {
        path: '/',
        Component: Home
    }, {
        path: '/login',
        Component: Login
    }, {
        path: '/register',
        Component: Register
    }, {
        path: '/report-incident',
        Component: AddIncident
    }
]

  