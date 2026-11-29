import { Link } from "react-router";
import Container from "../components/layout/Container";

export default function NotFoundPage() {
  return (
    <div className="pt-28">
      <Container>
        <h1>Page not found</h1>
        <p>this page does not exist</p>
        <Link to="/">&larr; Back home</Link>
      </Container>
    </div>
  );
}
