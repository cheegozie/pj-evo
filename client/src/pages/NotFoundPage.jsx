import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PageTransition from "../components/ui/PageTransition";
import Button from "../components/ui/Button";

const NotFoundPage = () => {
  return (
    <PageTransition className="grid min-h-[70vh] place-items-center px-4">
      <Helmet>
        <title>404 | PJ EVO TECH</title>
        <meta name="description" content="The page you requested does not exist." />
      </Helmet>
      <div className="max-w-lg text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-copper">404</p>
        <h1 className="mt-4 font-display text-5xl text-cream">Lost in the circuit?</h1>
        <p className="mt-3 text-sm text-muted">
          The route you requested was not found. Return to the main control room.
        </p>
        <Link to="/" className="mt-8 inline-block">
          <Button>Back Home</Button>
        </Link>
      </div>
    </PageTransition>
  );
};

export default NotFoundPage;

