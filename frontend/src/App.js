import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/site/Navbar";
import { Hero } from "./components/site/Hero";
import { About } from "./components/site/About";
import { Services } from "./components/site/Services";
import { Menu } from "./components/site/Menu";
import { Gallery } from "./components/site/Gallery";
import { Testimonials } from "./components/site/Testimonials";
import { Reservation } from "./components/site/Reservation";
import { Contact } from "./components/site/Contact";
import { Footer } from "./components/site/Footer";

const Home = () => {
    return (
        <div data-testid="home-page" className="bg-cream-100 text-ink-900">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Services />
                <Menu />
                <Gallery />
                <Testimonials />
                <Reservation />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
