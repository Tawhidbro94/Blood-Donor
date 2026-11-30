import { Link } from "react-router";
import PageSection from "@/components/PageSection";

export default function Home({ donors }) {
  return (
    <PageSection title="Donate blood, save lives">
      <div className="rounded-2xl bg-gradient-to-r from-red-600 to-rose-500 p-8 text-white shadow-lg">
        <p className="text-lg font-semibold">Find a donor fast, or join as one.</p>
        <p className="mt-1 text-sm">{donors.length} donor(s) registered</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/find" className="rounded-full bg-white px-5 py-2 text-sm font-medium text-red-600">
            Find a donor
          </Link>
          <Link to="/register" className="rounded-full border border-white px-5 py-2 text-sm font-medium">
            Become a donor
          </Link>
        </div>
      </div>
    </PageSection>
  );
}
