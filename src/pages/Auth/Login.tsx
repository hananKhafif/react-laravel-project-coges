import React, { useState, FormEvent } from "react";
import axios from "../../api/axiosClient";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const togglePassword = () => {
    const pwd = document.getElementById("password") as HTMLInputElement;
    const eye = document.getElementById("eyeIcon") as HTMLElement;

    if (pwd.type === "password") {
      pwd.type = "text";
      eye.innerHTML = `
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                 d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.956 9.956 0 012.293-3.95M6.873 6.872A9.953 9.953 0 0112 5c4.477 0 8.268 2.943 9.542 7a9.965 9.965 0 01-4.293 5.03M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                 d="M3 3l18 18" />
            `;
    } else {
      pwd.type = "password";
      eye.innerHTML = `
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                 d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                 d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            `;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);

    try {
      const res = await axios.post("/login", {
        email,
        password,
      });

      console.log("Login success:", res.data);

    } catch (err: any) {
      if (err.response?.data?.errors) {
        const formattedErrors = Object.values(err.response.data.errors)
          .flat()
          .map((e) => String(e));

        setErrors(formattedErrors);
      } else {
        setErrors(["Erreur de connexion"]);
      }
    }

    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-blue-100 min-h-screen flex flex-col">

      {/* HEADER */}
      <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <img
            src="https://img.icons8.com/ios-filled/50/0066ff/management.png"
            alt="Logo"
            className="h-10 w-10"
          />
          <span className="text-2xl font-bold text-blue-600">GestionRH</span>
        </div>
        <a href="/" className="text-blue-600 font-medium hover:text-blue-800 transition">
          Accueil
        </a>
      </header>

      {/* MAIN */}
      <main className="flex-1 flex flex-col justify-center items-center py-12 px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">

          <div className="flex flex-col items-center mb-6">
            <img
              src="https://img.icons8.com/ios-filled/50/0066ff/management.png"
              alt="Logo"
              className="h-12 w-12 mb-3"
            />
            <h1 className="text-2xl font-bold text-blue-700 mb-1">Connexion</h1>
            <p className="text-gray-500 text-sm">Connectez-vous à votre espace GestionRH</p>
          </div>

          {/* Errors */}
          {errors.length > 0 && (
            <div className="bg-red-50 text-red-500 p-3 rounded-md text-sm mb-3">
              {errors.map((err, i) => (
                <p key={i}>{err}</p>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-blue-700 font-medium mb-1">Adresse e-mail</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-md 
                                focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="exemple@domaine.com"
              />
            </div>

            <div className="relative">
              <label className="block text-blue-700 font-medium mb-1">Mot de passe</label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-md 
                                    focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Votre mot de passe"
                />
                <button
                  type="button"
                  onClick={togglePassword}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-blue-600"
                >
                  <svg
                    id="eyeIcon"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 
                                              9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 
                                              0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-md font-medium shadow 
                            hover:bg-blue-700 transition relative disabled:opacity-70"
            >
              <span className="inline-flex items-center">
                {!loading ? (
                  "Se connecter"
                ) : (
                  <>
                    Connexion en cours...
                    <svg
                      className="animate-spin ml-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10"
                        stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 
                                                  5.373 0 12h4zm2 5.291A7.962 7.962 0 
                                                  014 12H0c0 3.042 1.135 5.824 3 
                                                  7.938l3-2.647z"></path>
                    </svg>
                  </>
                )}
              </span>
            </button>
          </form>

          <div className="mt-6 text-center text-gray-500 text-sm">
            Si vous souhaitez un compte, contactez l'administrateur.
          </div>
        </div>
      </main>

      <footer className="bg-blue-800 text-white text-center py-4 mt-auto">
        © {new Date().getFullYear()} GestionRH. Tous droits réservés.
      </footer>
    </div>
  );
}
