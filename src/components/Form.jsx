import { useContext } from "react";
import { useForm } from "react-hook-form";
import { fetchData } from "../services/api";
import UserContext from "../context/Context";

function Form() {
  const { register, handleSubmit } = useForm();

  const { setData, setError } = useContext(UserContext);

  const onSubmit = async (user) => {
    const objectData = await fetchData(user.usernameInput);
    if (objectData) {
      setData(objectData);
      setError("");
      return;
    }

    setData({});
    setError("No user found");
  };

  return (
    <div className="form  flex flex-col   items-center bg-linear-to-br from-slate-300 to-slate-500 text-black rounded-2xl justify-center p-2 gap-y-2 font-mono">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-x-4">
          <label htmlFor="usernameInput">Enter User ID of github</label>
          <input
            className=" p-0.5 border-2 rounded-xl "
            placeholder="Enter userId......."
            {...register("usernameInput", { required: true })}
          />
        </div>

        <div className="flex items-center justify-center mt-2 ">
          <button className="rounded-xl p-1 bg-white " type="submit">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default Form;
