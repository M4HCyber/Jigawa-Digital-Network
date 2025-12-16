import { Link } from "react-router-dom";
import Section from "../ui/Section";

function PageNotFound() {
  return (
    <Section type="column">
      <div className="space-y-5">
        <h2>404</h2>
        <h3 className="text-2xl font-semibold">
          The page you are looking for could not be found 😢
        </h3>
        <Link className="font-semibold text-primary-600-link">
          &larr; Go back
        </Link>
      </div>
    </Section>
  );
}

export default PageNotFound;
