import { Link } from "react-router-dom";
import Reveal from "./Reveal";

/** Top banner for inner pages, with breadcrumb. */
const PageHeader = ({ eyebrow, title, text, crumb, children }) => (
  <header className="page-header">
    <div className="container">
      <Reveal>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            {crumb?.to && (
              <li><Link to={crumb.to}>{crumb.label}</Link></li>
            )}
            <li aria-current="page">{crumb?.current || title}</li>
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-title">{title}</h1>
        {text && <p className="page-lead">{text}</p>}
        {children}
      </Reveal>
    </div>
  </header>
);

export default PageHeader;
