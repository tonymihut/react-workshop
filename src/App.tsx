import Navbar from './components/Navbar';

// prop drilling
// import Dashboard from './components/Dashboard';

// router
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import Home from './pages/Home';
// import Employees from './pages/Employees';

// lazy loading
import { lazy, Suspense } from 'react';
// import LoadingSpinner from './components/LoadingSpinner';

// const Employees = lazy(() => import("./pages/Employees"));
const Employees = lazy(() =>
  new Promise<{ default: React.ComponentType<any> }>((resolve) => {
    setTimeout(() => {
      resolve(import("./pages/Employees"));
    }, 4000);
  })
);

const Home = lazy(() =>
  new Promise<{ default: React.ComponentType<any> }>((resolve) => {
    setTimeout(() => {
      resolve(import("./pages/Home"));
    }, 4000);
  })
);

import "./App.css";
import LoadingSpinner from './components/LoadingSpinner';
import Skeleton from './components/Skeleton';

const NotFound = () => {
  return (
    <h2>
      No page foud here please go
      <Link to="/home">away</Link>
    </h2>
  )
};

function App() {
  // return (
  //   <div className="min-h-screen bg-gray-100">
  //     <Navbar />
  //     <Dashboard />
  //   </div>
  // );

  return (
    <BrowserRouter>
      <Navbar />

      <div className="p-6">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/employees" element={
              <Suspense fallback={<Skeleton />}>
                <Employees />
              </Suspense>
            } />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

export default App;
