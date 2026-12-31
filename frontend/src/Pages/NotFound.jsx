import { Link } from "react-router-dom";
import Seo from "../Components/ui/Seo";

const NotFound = () => (
  <>
    <Seo title="Page not found" />
    <section className="not-found">
      <div className="container">
        <p className="not-found__code">404</p>
        <h1 className="page-title">This page doesn&apos;t exist</h1>
        <p className="page-lead">The link may be broken or the page may have moved.</p>
        <div className="page-header__actions" style={{ justifyContent: "center" }}>
          <Link to="/" className="btn btn--primary">Back to home</Link>
          <Link to="/projects" className="btn btn--secondary">View projects</Link>
        </div>
      </div>
    </section>
  </>
);

export default NotFound;
