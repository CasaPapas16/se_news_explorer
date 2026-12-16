import { useEffect, useRef, useState } from "react";
import "./AuthModal.css";

function AuthModal({ onClose, onAuthenticate }) {
  const [formType, setFormType] = useState("sign-in");
  const [errorMessage, setErrorMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isRegistrationComplete, setIsRegistrationComplete] = useState(false);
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
    setEmailError("");
    setPasswordError("");

    const email = String(formData.get("email") ?? "").trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setEmailError("Invalid email address");
      return;
    }

    try {
      const result = await onAuthenticate({
        email,
        username: String(formData.get("username") ?? "").trim(),
        password: String(formData.get("password") ?? ""),
        mode: isSignUp ? "sign-up" : "sign-in",
      });
      if (result?.registered) {
        setIsRegistrationComplete(true);
      }
    } catch (error) {
      console.error("Authentication failed:", error);
      if (error.message === "EMAIL_IN_USE") {
        setEmailError("This email is not available");
      } else if (error.message === "INVALID_EMAIL") {
        setEmailError("Invalid email address");
      } else if (error.message === "INVALID_PASSWORD") {
        setPasswordError("Invalid password");
      } else if (error.message === "INVALID_CREDENTIALS") {
        setPasswordError("Invalid password");
      } else {
        setErrorMessage("Sorry, something went wrong. Please try again.");
      }
    }
  }

  function handleSwitchForm() {
    setErrorMessage("");
    setEmailError("");
    setPasswordError("");
    setFormType(isSignUp ? "sign-in" : "sign-up");
  }

  function handleSuccessSignIn() {
    setIsRegistrationComplete(false);
    setFormType("sign-in");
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
          {isRegistrationComplete
            ? "Registration successfully completed!"
            : isSignUp
              ? "Sign up"
              : "Sign in"}
        </h2>
        {isRegistrationComplete ? (
          <button
            className="auth-modal__success-button"
            type="button"
            onClick={handleSuccessSignIn}
          >
            Sign in
          </button>
        ) : (
          <form className="auth-modal__form" onSubmit={handleSubmit} noValidate>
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
              aria-invalid={Boolean(emailError)}
              required
            />
            {emailError && (
              <p className="auth-modal__field-error" role="alert">
                {emailError}
              </p>
            )}
          </label>
          <label className="auth-modal__field">
            <span className="auth-modal__label">Password</span>
            <input
              className="auth-modal__input"
              type="password"
              name="password"
              placeholder="Enter password"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              aria-invalid={Boolean(passwordError)}
              required
            />
            {passwordError && (
              <p className="auth-modal__field-error" role="alert">
                {passwordError}
              </p>
            )}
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
        )}
        {!isRegistrationComplete && (
          <p className="auth-modal__switch">
            or{" "}
            <button
              className="auth-modal__switch-button"
              type="button"
              onClick={handleSwitchForm}
            >
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </p>
        )}
      </section>
    </div>
  );
}

export default AuthModal;
