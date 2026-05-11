import { useState } from "react";

const UserForm = ({ userData, setUserData }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: 0,
  });

  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    age: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = {
      name: "",
      email: "",
      age: "",
    };

    const namePattern = /^[a-zA-z]+$/;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.name || !namePattern.test(formData.name)) {
      errors.name = "Invalid Name";
    }

    if (!formData.email || !emailPattern.test(formData.email)) {
      errors.email = "Invalid Email";
    }

    if (!formData.age || formData.age < 18 || formData.age > 40) {
      errors.age = "Age must be between 18 to 40";
    }

    setFormErrors(errors);

    if (errors.name || errors.email || errors.age) return;

    setUserData([...userData, formData]);
    setFormData({
      name: "",
      email: "",
      age: 0,
    });
  };

  return (
    <div className="w-full max-w-sm border border-zinc-300 rounded-2xl p-8 mx-auto mt-3">
      <h2 className="text-base font-medium text-zinc-800 mb-5.5">
        Form Submisson
      </h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2.5">
          <label className="text-xs text-zinc-400">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="bg-zinc-50 border border-zinc-300 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-500 transition-colors"
          />
          <span className="text-xs text-red-700">{formErrors.name}</span>
        </div>
        <div className="flex flex-col gap-2.5">
          <label className="text-xs text-zinc-400">Email</label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="bg-zinc-50 border border-zinc-300 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-500 transition-colors"
          />
          <span className="text-xs text-red-700">{formErrors.email}</span>
        </div>
        <div className="flex flex-col gap-2.5">
          <label className="text-xs text-zinc-400">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age"
            className="bg-zinc-50 border border-zinc-300 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-500 transition-colors"
          />
          <span className="text-xs text-red-700">{formErrors.age}</span>
        </div>
        <button
          type="submit"
          className="bg-black hover:bg-black/90 text-white text-base py-3 rounded-lg transition-colors cursor-pointer mt-1"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default UserForm;
