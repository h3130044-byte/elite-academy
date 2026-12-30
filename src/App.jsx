import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SubjectPage from './pages/Subject.jsx'
import LessonPage from './pages/Lesson.jsx'
import QuizPage from './pages/Quiz.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Booking from './pages/Booking.jsx'
import MyBookings from './pages/MyBookings.jsx'
import Manage from './pages/Manage.jsx'
import Pricing from './pages/Pricing.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/subject/:slug" element={<SubjectPage />} />
        <Route path="/lesson/:id" element={<LessonPage />} />
        <Route path="/quiz/:slug" element={<QuizPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/manage" element={<Manage />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  )
}
