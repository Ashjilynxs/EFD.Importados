import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../Components/Context/AuthContext";
import styles from "./CriarConta.module.css";

export default function CriarConta() {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
 const [showPassword, setShowPassword] =
  useState(false);

const [
  showConfirmPassword,
  setShowConfirmPassword,
] = useState(false);
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!form.name.trim()) {
      return "Informe seu nome.";
    }

    if (!form.email.trim()) {
      return "Informe seu e-mail.";
    }

    if (form.password.length < 6) {
      return "A senha precisa ter pelo menos 6 caracteres.";
    }

    if (form.password !== form.confirmPassword) {
      return "As senhas não são iguais.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      await signUp({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      setSuccess(
        "Conta criada com sucesso! Verifique seu e-mail para confirmar o cadastro."
      );

      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (error) {
      console.error("Erro ao criar conta:", error);

      if (
        error.message?.toLowerCase().includes("already registered") ||
        error.message?.toLowerCase().includes("already exists")
      ) {
        setError("Este e-mail já está cadastrado.");
      } else {
        setError(
          error.message ||
            "Não foi possível criar sua conta."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.registerBox}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            NOVO CLIENTE
          </span>

          <h1>
            Crie sua <em>conta</em>
          </h1>

          <p>
            Cadastre-se para acessar seu carrinho,
            acompanhar seus pedidos e finalizar suas
            compras.
          </p>
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          <label>
            Nome completo

            <div className={styles.inputGroup}>
              <i className="bi bi-person" />

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Digite seu nome"
                autoComplete="name"
                required
              />
            </div>
          </label>

          <label>
            E-mail

            <div className={styles.inputGroup}>
              <i className="bi bi-envelope" />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="seuemail@exemplo.com"
                autoComplete="email"
                required
              />
            </div>
          </label>

       
<label>
  Senha

  <div className={styles.passwordInput}>
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      value={form.password}
      onChange={handleChange}
      placeholder="Mínimo de 6 caracteres"
      autoComplete="new-password"
      minLength={6}
      required
    />

    <button
      type="button"
      className={styles.eyeButton}
      onClick={() =>
        setShowPassword((current) => !current)
      }
      aria-label={
        showPassword
          ? "Ocultar senha"
          : "Mostrar senha"
      }
    >
      <i
        className={
          showPassword
            ? "bi bi-eye-slash"
            : "bi bi-eye"
        }
      />
    </button>
  </div>
</label>
  
          <label>
  Confirmar senha

  <div className={styles.passwordInput}>
    <input
      type={
        showConfirmPassword
          ? "text"
          : "password"
      }
      name="confirmPassword"
      value={form.confirmPassword}
      onChange={handleChange}
      placeholder="Digite a senha novamente"
      autoComplete="new-password"
      minLength={6}
      required
    />

    <button
      type="button"
      className={styles.eyeButton}
      onClick={() =>
        setShowConfirmPassword(
          (current) => !current
        )
      }
      aria-label={
        showConfirmPassword
          ? "Ocultar senha"
          : "Mostrar senha"
      }
    >
      <i
        className={
          showConfirmPassword
            ? "bi bi-eye-slash"
            : "bi bi-eye"
        }
      />
    </button>
  </div>
</label>

          {error && (
            <div className={styles.error}>
              <i className="bi bi-exclamation-circle" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className={styles.success}>
              <i className="bi bi-check-circle" />
              <span>{success}</span>
            </div>
          )}

          <button
  type="submit"
  disabled={loading}
  className={styles.submitButton}
>
  {loading ? "CRIANDO CONTA..." : "CRIAR CONTA"}

  {!loading && (
    <i className="bi bi-arrow-right" />
  )}
</button>
        </form>

        <div className={styles.loginArea}>
          <span>Já possui uma conta?</span>

          <Link to="/login">
            Entrar
          </Link>
        </div>

        <Link
          className={styles.backLink}
          to="/inicial"
        >
          <i className="bi bi-arrow-left" />
          Voltar para a página inicial
        </Link>
      </section>
    </main>
  );
}