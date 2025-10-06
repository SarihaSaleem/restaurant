import Header from "./components/Header";
import Footer from "./components/Footer";
import Menu from "./components/Menu_Section";
import About from "./components/About_Section";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Menu />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;