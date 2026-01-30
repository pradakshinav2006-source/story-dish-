import { BrowserRouter, Routes, Route } from "react-router-dom";
import Stories from "./pages/Stories";
import About from "./pages/About";
import Collections from "./pages/Collections";
import Journal from "./pages/Journal";
import Explore from "./pages/Explore";
import Contact from "./pages/Contact";
import StoryExperience from "./pages/StoryExperience";
import ShareStory from "./pages/ShareStory";
import Payment from "./pages/Payment";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ DEFAULT PAGE */}
        <Route path="/" element={<Stories />} />

        {/* OTHER PAGES */}
        <Route path="/stories" element={<Stories />} />
        <Route path="/about" element={<About />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/experience" element={<StoryExperience />} />
        <Route path="/share-story" element={<ShareStory />} />
        <Route path="/payment" element={<Payment />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
