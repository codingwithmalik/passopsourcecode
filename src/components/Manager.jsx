import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const passwordRef = useRef();
  const [passwordsArray, setpasswordsArray] = useState([]);
  const [form, setform] = useState({
    website: "",
    username: "",
    password: "",
  });

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setpasswordsArray(JSON.parse(passwords));
    }
  }, []);

  const savePassword = () => {
    if (
      form.website.length < 3 ||
      form.username.length < 3 ||
      form.password.length < 3
    ) {
      toast.error("Please fill in all fields Completely", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      return;
    }
    setpasswordsArray([...passwordsArray, { ...form, id: uuidv4() }]);
    localStorage.setItem(
      "passwords",
      JSON.stringify([...passwordsArray, { ...form, id: uuidv4() }])
    );
    setform({
      website: "",
      username: "",
      password: "",
    });
    toast.success("Password saved successfully", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  };
  const deletePassword = (id) => {
    const confirm = window.confirm("Are you sure you want to delete this?");
    if (confirm) {
      setpasswordsArray(passwordsArray.filter((item) => item.id !== id));
      localStorage.setItem(
        "passwords",
        JSON.stringify(passwordsArray.filter((item) => item.id !== id))
      );
      toast.success("Password deleted successfully", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    }
  };
  const editPassword = (id) => {
    setform(passwordsArray.find((item) => item.id === id));
    setpasswordsArray(passwordsArray.filter((item) => item.id !== id));
  };

  const showPassword = () => {
    passwordRef.current.type === "password"
      ? (passwordRef.current.type = "text")
      : (passwordRef.current.type = "password");
  };
  const handlechange = (e) => {
    setform({ ...form, [e.target.id]: e.target.value });
  };
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard ", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  };

  return (
    <>
      <ToastContainer />
      <div className="relative min-h-[84.4vh] min-w-screen max-w-screen bg-slate-950 overflow-hidden  text-white">
        <div className="absolute bottom-0 left-[-15%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
        <div className="absolute bottom-0 right-[-15%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
        <div className="mx-auto max-w-4xl my-4 p-2 lg:p-0">
          <h1 className="logo font-bold text-4xl text-white text-center pt-4">
            <span className="text-amber-400">&lt;</span>Pass
            <span className="text-amber-400">OP/&gt;</span>
          </h1>
          <p className="text-lg text-yellow-600 text-center">
            Your own password manager
          </p>
          <div className="flex flex-col p-4 items-center">
            <input
              value={form.website}
              type="text"
              name=""
              onChange={handlechange}
              id="website"
              placeholder="Enter website URL"
              className="mb-4 p-1 px-4 w-full text-gray-300  rounded-full bg-slate-800 border border-amber-400"
            />
            <div className="flex w-full justify-between gap-4 flex-col sm:flex-row">
              <input
                type="text"
                name=""
                onChange={handlechange}
                value={form.username}
                id="username"
                placeholder="Enter Username"
                className=" p-1 px-4  w-full text-gray-300  rounded-full bg-slate-800 border border-amber-400"
              />
              <div className=" relative">
                <input
                  type="password"
                  name=""
                  ref={passwordRef}
                  onChange={handlechange}
                  value={form.password}
                  id="password"
                  placeholder="Enter Password"
                  className=" p-1 px-4 w-full text-gray-300  rounded-full bg-slate-800 border border-amber-400"
                />
                <span
                  className="absolute right-1 top-0 cursor-pointer"
                  onClick={() => {
                    showPassword();
                  }}
                >
                  <lord-icon
                    src="https://cdn.lordicon.com/dicvhxpz.json"
                    trigger="hover"
                    stroke="bold"
                    colors="primary:white,secondary:#e8b730"
                    className="font-bold cursor-pointer"
                  ></lord-icon>
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                savePassword();
              }}
              className="mt-4 w-fit bg-amber-300 gap-1 text-slate-900 font-bold p-1 px-6 rounded-full hover:bg-amber-400 transition justify-center items-center flex border-2 border-amber-500"
            >
              <lord-icon
                src="https://cdn.lordicon.com/tsrgicte.json"
                trigger="hover"
                stroke="bold"
                colors="primary:black,secondary:#black"
                onClick={() => {
                  savePassword();
                }}
              ></lord-icon>
              Save Password
            </button>
          </div>
          <div className="passwords">
            <h2 className="text-2xl font-bold py-4">Your Saved Passwords</h2>
            {passwordsArray.length === 0 && <div>No passwords saved yet</div>}
            {passwordsArray.length !== 0 && (
              <table className="table-auto w-full h-full rounded-md bg-clip-padding backdrop-filter backdrop-blur-3xl bg-opacity-100 border border-gray-100 overflow-hidden">
                <thead className=" bg-gray-900 text-amber-400">
                  <tr className="">
                    <th className="py-2">Website</th>
                    <th className="py-2">Username</th>
                    <th className="py-2">Password</th>
                    <th className="py-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300 bg-slate-700">
                  {passwordsArray.map((item, index) => {
                    return (
                      <tr key={index}>
                        <td className="text-center py-2 border-1 border-amber-50 ">
                          <div className="flex justify-center items-center">
                            <a
                              href={`http://${item.website}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.website}
                            </a>
                            <div
                              className="mt-1"
                              onClick={() => copyToClipboard(item.website)}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/gsjfryhc.json"
                                trigger="hover"
                                stroke="bold"
                                colors="primary:#e4e4e4,secondary:#e8b730"
                                className="copy w-6 inline-block ml-2 cursor-pointer"
                              ></lord-icon>
                            </div>
                          </div>
                        </td>
                        <td className="text-center py-2 border-1 border-amber-50 ">
                          <div className="flex justify-center items-center">
                            {item.username}
                            <div
                              className="mt-1"
                              onClick={() => copyToClipboard(item.username)}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/gsjfryhc.json"
                                trigger="hover"
                                stroke="bold"
                                colors="primary:#e4e4e4,secondary:#e8b730"
                                className="copy w-6 inline-block ml-2 cursor-pointer"
                              ></lord-icon>
                            </div>
                          </div>
                        </td>
                        <td className="text-center  py-2 border-1 border-amber-50">
                          <div className="flex justify-center items-center">
                            <span>{item.password}</span>
                            <div
                              className="mt-1"
                              onClick={() => copyToClipboard(item.password)}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/gsjfryhc.json"
                                trigger="hover"
                                stroke="bold"
                                colors="primary:#e4e4e4,secondary:#e8b730"
                                className="copy w-6 inline-block ml-2 cursor-pointer"
                              ></lord-icon>
                            </div>
                          </div>
                        </td>
                        <td className="text-center  py-2 border-1 border-amber-50 ">
                          <span
                            className="cursor-pointer mx-1"
                            onClick={() => editPassword(item.id)}
                          >
                            <lord-icon
                              className="edit w-6 inline-block cursor-pointer"
                              src="https://cdn.lordicon.com/fikcyfpp.json"
                              trigger="hover"
                              stroke="bold"
                              colors="primary:#b4b4b4,secondary:#e8b730"
                            ></lord-icon>
                          </span>
                          <span
                            className="cursor-pointer mx-1"
                            onClick={() => deletePassword(item.id)}
                          >
                            <lord-icon
                              className="delete w-6 inline-block cursor-pointer"
                              src="https://cdn.lordicon.com/jzinekkv.json"
                              trigger="hover"
                              stroke="bold"
                              colors="primary:#b4b4b4,secondary:#e8b730"
                            ></lord-icon>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Manager;
