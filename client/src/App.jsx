import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './components/shared/Navbar';
import Login from './pages/Login';
import HeroSection from './pages/student/HeroSection';
import MainLayout from './layout/MainLayout';

function App() {

  const appRouter = createBrowserRouter([
    {
      element: <MainLayout />,
      children: [
       { path: "/", element: <HeroSection />},
       { path: "/login", element: <Login />}
      ]
    }
  ])

  return (
    <div>
      <RouterProvider router={appRouter} />
    </div>
  )
}

export default App;