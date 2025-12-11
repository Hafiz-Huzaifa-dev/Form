"use client";

import { useState, useEffect } from "react";

type FormDataType = {
  name: string;
  email: string;
  password: string;
  image: string;
};

export default function Page() {
  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    email: "",
    password: "",
    image: "",
  });

  const [savedForms, setSavedForms] = useState<FormDataType[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  
  useEffect(() => {
    const data = localStorage.getItem("savedForms");
    if (data) setSavedForms(JSON.parse(data));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;

    if (name === "image" && files && files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        const imgURL = reader.result as string;
        setFormData((prev) => ({ ...prev, image: imgURL }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let updatedForms: FormDataType[];
    if (editingIndex !== null) {
      
      updatedForms = [...savedForms];
      updatedForms[editingIndex] = formData;
      setEditingIndex(null);
    } else {
      
      updatedForms = [...savedForms, formData];
    }

    setSavedForms(updatedForms);
    localStorage.setItem("savedForms", JSON.stringify(updatedForms));

    
    setFormData({ name: "", email: "", password: "", image: "" });
  };

  const handleDelete = (index: number) => {
    const updatedForms = savedForms.filter((_, i) => i !== index);
    setSavedForms(updatedForms);
    localStorage.setItem("savedForms", JSON.stringify(updatedForms));
  };

  const handleEdit = (index: number) => {
    const formToEdit = savedForms[index];
    setFormData(formToEdit);
    setEditingIndex(index);
  };

  return (
    <div className="p-5 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">
        {editingIndex !== null ? "Edit Form" : "Fill the Form"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder=" Name"
          className="border p-2 rounded"
          value={formData.name}
          onChange={handleChange}
          required
          
        />

        <input
          type="email"
          name="email"
          placeholder=" Email"
          className="border p-2 rounded"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder=" Password"
          className="border p-2 rounded"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          name="image"
          accept="image/*"
          className="border p-2 rounded"
          onChange={handleChange}
          required
        />

        {formData.image && (
          <img
            src={formData.image}
            alt="Uploaded"
            className="w-32 h-32 object-cover rounded"
          />
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          {editingIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      <div className="mt-8">
        <h3 className="font-bold text-lg mb-2">Saved Forms:</h3>
        {savedForms.map((item, index) => (
          <div
            key={index}
            className="mb-4 p-4 border rounded bg-gray-100"
          >
            <p><strong>Name:</strong> {item.name}</p>
            <p><strong>Email:</strong> {item.email}</p>
            <p><strong>Password:</strong> {item.password}</p>
            {item.image && (
              <img
                src={item.image}
                alt="Saved"
                className="w-32 h-32 object-cover rounded mt-2"
              />
            )}
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(index)}
                className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {savedForms.length > 0 && (
          <button
            onClick={() => {
              setSavedForms([]);
              localStorage.removeItem("savedForms");
            }}
            className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  );
}
