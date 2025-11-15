import React from "react";
import { Link } from "react-router-dom";

const Welcome: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center sticky top-0 z-20 w-full">
        <div className="flex items-center gap-3">
          <img
            src="https://img.icons8.com/ios-filled/50/0066ff/management.png"
            alt="Logo"
            className="h-10 w-10"
          />
          <span className="text-2xl font-bold text-blue-600">GestionRH</span>
        </div>

        <Link
          to="/login"
          className="bg-blue-600 text-white px-6 py-2 rounded-md shadow hover:bg-blue-700 transition font-medium">
          Commencer
        </Link>
      </header>

       <main className="flex-1 w-full py-16 px-4 text-center">
        <h1 className="text-5xl font-black text-blue-800 mb-6">
          Bienvenue sur GestionRH
        </h1>
        <div className="text-blue-600 text-xl font-medium mb-8 max-w-2xl mx-auto">
          La solution moderne pour la gestion des absences et congés de vos
          collaborateurs
        </div>
        
        <Link
          to="/login"
          className="mt-2 bg-blue-600 text-white px-8 py-3 rounded-md text-xl font-bold shadow hover:bg-blue-700 transition-all duration-200 inline-block"
        >
          Commencer
        </Link>
      </main>

       <section
        id="about"
        className="bg-white py-16 px-4 border-t border-blue-100 w-full"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-blue-700 mb-8 text-center">
            Fonctionnalités
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
             <div className="bg-blue-50 rounded-lg p-6 shadow-sm border border-blue-100 flex flex-col items-center mx-auto">
              <span className="mb-3 text-blue-600">
                <img
                  src="https://img.icons8.com/ios-filled/50/0066ff/attendance-mark.png"
                  alt="Absence"
                  className="h-10 w-10"
                />
              </span>
              <h3 className="text-lg font-semibold text-blue-700 mb-1">
                Gestion des absences
              </h3>
              <p className="text-gray-600 text-center">
                Déclarez et suivez les absences de vos collaborateurs simplement.
              </p>
            </div>

             <div className="bg-blue-50 rounded-lg p-6 shadow-sm border border-blue-100 flex flex-col items-center mx-auto">
              <span className="mb-3 text-blue-600">
                <img
                  src="https://img.icons8.com/ios-filled/50/0066ff/appointment-reminders--v1.png"
                  alt="Notifications"
                  className="h-10 w-10"
                />
              </span>
              <h3 className="text-lg font-semibold text-blue-700 mb-1">
                Notifications automatiques
              </h3>
              <p className="text-gray-600 text-center">
                Recevez des alertes pour chaque nouvelle demande ou validation.
              </p>
            </div>
          </div>
        </div>
      </section>

       <footer className="bg-blue-800 text-white text-center py-4 w-full mt-auto">
        &copy; {new Date().getFullYear()} GestionRH. Tous droits réservés.
      </footer>
    </div>
  );
};

export default Welcome;
