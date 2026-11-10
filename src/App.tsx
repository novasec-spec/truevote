import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

import Landing from './pages/Landing'
import About from './pages/About'
import HowToVote from './pages/HowToVote'
import FAQ from './pages/FAQ'
import Verify from './pages/Verify'
import Explorer from './pages/Explorer'
import Results from './pages/Results'
import Candidates from './pages/Candidates'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Vote from './pages/Vote'
import VoteReview from './pages/VoteReview'
import VoteSuccess from './pages/VoteSuccess'
import Receipt from './pages/Receipt'
import Profile from './pages/Profile'
import Simple from './pages/Simple'
import NotFound from './pages/NotFound'

import AdminDashboard from './pages/admin/AdminDashboard'
import AdminCandidates from './pages/admin/AdminCandidates'
import AdminVoters from './pages/admin/AdminVoters'
import AdminResults from './pages/admin/AdminResults'
import AdminElections from './pages/admin/AdminElections'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-to-vote" element={<HowToVote />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/explorer" element={<Explorer />} />
          <Route path="/results" element={<Results />} />
          <Route path="/candidates" element={<Candidates />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/civic-education" element={<Simple title="Civic Education" body="Learn how elections work, why your vote matters, and how TRUEVOTE keeps the process secure and transparent. (Full lesson modules coming soon in this demo.)" />} />
          <Route path="/accessibility" element={<Simple title="Accessibility Statement" body="TRUEVOTE targets WCAG 2.1 AA: full keyboard navigation, ARIA labelling, adjustable font size, and a high-contrast dark mode (top-right toggle)." />} />
          <Route path="/privacy" element={<Simple title="Privacy Policy" body="TRUEVOTE separates personal identity from vote records. Your vote is linked only to a salted, one-way hash — never to your name or National ID." />} />
          <Route path="/terms" element={<Simple title="Terms of Use" body="This is a demonstration build of TRUEVOTE using mock data. Do not enter real personal or government ID information." />} />
          <Route path="/contact" element={<Simple title="Contact & Support" body="Need help? Use the Rafiki chatbot in the bottom-right corner, or email support@truevote.test (demo)." />} />
          <Route path="/forgot-password" element={<Simple title="Reset Password" body="In this demo build, password reset via OTP is simulated. In production this page sends a one-time code via SMS/email through Twilio and SendGrid." />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vote" element={<Vote />} />
            <Route path="/vote/review" element={<VoteReview />} />
            <Route path="/vote/success" element={<VoteSuccess />} />
            <Route path="/receipt" element={<Receipt />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/candidates" element={<AdminCandidates />} />
            <Route path="/admin/voters" element={<AdminVoters />} />
            <Route path="/admin/results" element={<AdminResults />} />
            <Route path="/admin/elections" element={<AdminElections />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
