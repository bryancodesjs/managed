import { Link } from "react-router";
import { Spinner } from "~/components/ui/spinner";

export default function Loader() {
  return (
    <div className="w-full flex flex-col items-center justify-center h-screen gap-10">
      <img src="/logo.svg" alt="" />
      <div className="flex items-center gap-4">
        <Spinner /> Loading your offers...
      </div>

      <Link to="/" className="text-blue-500 underline mt-10">
        Go back to Home
      </Link>
    </div>
  );
}
