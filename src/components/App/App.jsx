import { useState } from "react";
import "./App.css";
import Header from "../Header/Header";
import Main from "../Main/Main";
import SearchResults from "../SearchResults/SearchResults";
import AuthModal from "../AuthModal/AuthModal";

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="page">
      <section className="page__hero">
        <div className="page__content">
          <Header onSignInClick={() => setIsAuthModalOpen(true)} />
          <Main onSearch={setSearchTerm} />
        </div>
      </section>
      {searchTerm && (
        <SearchResults key={searchTerm} searchTerm={searchTerm} />
      )}
      {isAuthModalOpen && (
        <AuthModal onClose={() => setIsAuthModalOpen(false)} />
      )}
    </div>
  );
}

export default App;
