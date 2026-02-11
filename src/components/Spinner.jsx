import ClipLoader from "react-spinners/ClipLoader";

const Loader = () => {
  return (
    <div className="flex justify-center items-center w-full min-h-[40vh]">
      <ClipLoader size={50} color="#6366f1" />
    </div>
  );
};

export default Loader;
