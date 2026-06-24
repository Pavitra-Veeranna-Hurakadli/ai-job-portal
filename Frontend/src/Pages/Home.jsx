import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="p-10">
        <h1 className="text-4xl font-bold">
          AI Job Portal
        </h1>

        <p className="mt-4">
          Find your dream job with AI assistance.
        </p>
      </div>
    </>
  );
}

export default Home;