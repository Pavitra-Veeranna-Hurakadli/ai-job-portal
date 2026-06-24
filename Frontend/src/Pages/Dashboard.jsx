import Navbar from "../components/Navbar";

function Dashboard() {

  return (
    <>
      <Navbar />

      <div className="p-10">

        <h1 className="text-3xl">
          Dashboard
        </h1>

        <p className="mt-3">
          Welcome to your profile dashboard.
        </p>

      </div>
    </>
  );
}

export default Dashboard;