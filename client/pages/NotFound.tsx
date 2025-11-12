import { ChevronLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md w-full animate-slide-up">
        <div className="mb-8">
          <h1 className="text-8xl font-black gradient-text mb-4">404</h1>
          <p className="text-2xl font-bold mb-2">Page Not Found</p>
          <p className="text-foreground/60 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold smooth-transition hover:shadow-lg hover:shadow-primary/50 active:scale-95"
          >
            <Home className="w-4 h-4" />
            Accueil
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 border-primary text-primary font-semibold smooth-transition hover:bg-primary/5 active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
            Retour
          </button>
        </div>

        <div className="mt-12 p-6 rounded-lg bg-card border border-border">
          <p className="text-sm text-foreground/60">
            If you think this is an error, please{" "}
            <Link to="/contact" className="text-primary font-semibold hover:underline">
              contact me
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
