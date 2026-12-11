import { useEffect, useRef, useState } from "react";
import "./AuthModal.css";

function AuthModal({ onClose, onAuthenticate }) {
  const [formType, setFormType] = useState("sign-in");
  const [errorMessage, setErrorMessage] = useState("");
  const dialogRef = useRef(null);
  const isSignUp = formType === "sign-up";

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    dialogRef.current?.querySelector("input")?.focus();

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setErrorMessage("");

    try {
      await onAuthenticate({
        email: String(formData.get("email") ?? "").trim(),
        username: String(formData.get("username") ?? "").trim(),
      });
    } catch (error) {
      console.error("Mock authentication failed:", error);
      setErrorMessage("Sorry, something went wrong. Please try again.");
    }
  }

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="auth-modal" onMouseDown={handleOverlayClick}>
      <section
        className="auth-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        ref={dialogRef}
      >
        <button
          className="auth-modal__close"
          type="button"
          aria-label="Close"
          onClick={onClose}
        >
          <span />
          <span />
        </button>
        <h2 className="auth-modal__title" id="auth-modal-title">
          {isSignUp ? "Sign up" : "Sign in"}
        </h2>
        <form className="auth-modal__form" onSubmit={handleSubmit}>
          {isSignUp && (
            <label className="auth-modal__field">
              <span className="auth-modal__label">Username</span>
              <input
                className="auth-modal__input"
                type="text"
                name="username"
                placeholder="Enter username"
                autoComplete="username"
                required
              />
            </label>
          )}
          <label className="auth-modal__field">
            <span className="auth-modal__label">Email</span>
            <input
              className="auth-modal__input"
              type="email"
              name="email"
              placeholder="Enter email"
              autoComplete="email"
              required
            />
          </label>
          <label className="auth-modal__field">
            <span className="auth-modal__label">Password</span>
            <input
              className="auth-modal__input"
              type="password"
              name="password"
              placeholder="Enter password"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              required
            />
          </label>
          <button className="auth-modal__submit" type="submit">
            {isSignUp ? "Sign up" : "Sign in"}
          </button>
          {errorMessage && (
            <p className="auth-modal__error" role="alert">
              {errorMessage}
            </p>
          )}
        </form>
        <p className="auth-modal__switch">
          or{" "}
          <button
            className="auth-modal__switch-button"
            type="button"
            onClick={() => setFormType(isSignUp ? "sign-in" : "sign-up")}
          >
            {isSignUp ? "Sign in" : "Sign up"}
          </button>
        </p>
      </section>
    </div>
  );
}

export default AuthModal;
