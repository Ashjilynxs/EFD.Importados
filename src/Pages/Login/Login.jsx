import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../Components/Context/AuthContext.jsx";
import styles from "./Login.module.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const { signIn } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
   const [showPassword, setShowPassword] = useState(false);
   
  const destination =
    location.state?.from || "/carrinho";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await signIn({
        email: form.email.trim(),
        password: form.password,
      });

      navigate(destination, {
        replace: true,
      });
    } catch (error) {
      setError(
        error.message ||
          "E-mail ou senha inválidos."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.loginBox}>
        <span className={styles.eyebrow}>
          ÁREA DO CLIENTE
        </span>

        <h1>
          Acesse sua <em>conta</em>
        </h1>

        <p>
          Entre para acessar seu carrinho e continuar sua
          compra.
        </p>

        <form onSubmit={handleSubmit}>
          <label>
            E-mail
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="seuemail@exemplo.com"
              autoComplete="email"
              required
            />
          </label>

          <label>
  Senha

  <div className={styles.passwordInput}>
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      value={form.password}
      onChange={handleChange}
      placeholder="Digite sua senha"
      autoComplete="current-password"
      required
    />

    <button
      type="button"
      className={styles.eyeButton}
      onClick={() =>
        setShowPassword(!showPassword)
      }
    >
      <i
        className={
          showPassword
            ? "bi bi-eye-slash"
            : "bi bi-eye"
        }
      ></i>
    </button>
  </div>
</label>
          {error && (
            <p className={styles.error}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "ENTRANDO..." : "ENTRAR"}

            {!loading && (
              <i className="bi bi-arrow-right" />
            )}
          </button>
        </form>

        <div className={styles.actions}>
  <Link
    to="/criarconta"
    className={styles.createAccountButton}
  >
    <i className="bi bi-person-plus" />
    Criar uma conta
  </Link>

  <Link
    to="/inicial"
    className={styles.backButton}
  >
    <i className="bi bi-arrow-left" />
    Voltar para a página inicial
  </Link>
</div>
      </section>
    </main>
  );
}