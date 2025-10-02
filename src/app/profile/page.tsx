"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import Button from "@/components/Button";
import Image from "next/image";

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [preview, setPreview] = useState<string | null>(null);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add API call to update user profile
    alert("Profile updated!");
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6 bg-white p-6 rounded shadow"
      >
        <h2 className="text-2xl font-bold mb-4 text-black">Edit Profile</h2>
        <div className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
            {preview ? (
              <Image
                src={preview}
                alt="Profile Preview"
                fill
                className="object-cover"
              />
            ) : (
              <span className="text-gray-400">No Image</span>
            )}
          </div>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>
        <div className="space-y-2">
          <label htmlFor="name" className="text-black">
            Name
          </label>
          <Input
            id="name"
            value={name}
            onChange={handleNameChange}
            required
            className="text-black"
          />
        </div>
        <Button type="submit" className="w-full">
          Save Changes
        </Button>
        {/* TODO: Implement backend API to save profile picture and name */}
      </form>
    </div>
  );
}
