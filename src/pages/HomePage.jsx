import { useContext } from "react";
import ProfileCard from "../components/ProfileCard";
import UserContext from "../context/Context";

function HomePage() {
  const { data, error } = useContext(UserContext);
  return (
    <>
      {data?.url && (
        <div className="flex gap-5 flex-wrap bg-linear-to-r from-slate-300 to-slate-500 p-4 rounded-2xl">
          <ProfileCard />
        </div>
      )}
      {error && (
        <p className="mt-3 rounded-xl bg-linear-to-r from-slate-300 to-slate-500  px-4 py-2 text-center text-red-700 font-semibold">
          {error}
        </p>
      )}
    </>
  );
}

export default HomePage;
