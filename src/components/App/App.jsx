import "./App.css";
import Header from "../Header/Header";
import Main from "../Main/Main";

function App() {
  return (
    <div className="page">
      <section className="page__hero">
        <div className="page__content">
          <Header />
          <Main />
        </div>
      </section>
    </div>
  );
}

export default App;
