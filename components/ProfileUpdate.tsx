"use client";

import {profileSave} from "@/app/actions/users";
import {useState} from "react";
import {toast} from "sonner";
import {useUser} from "./context/UserContext";
import {buttonVariants} from "./ui/button";

export default function ProfileUpdate() {
  const {user: userData} = useUser();
  const [loading, setLoading] = useState(false);
  const [newData, setnewData] = useState(userData);

  const saveProfile = async () => {
    setLoading(true);
    const {error, succsess} = JSON.parse(await profileSave(newData));
    if (error) {
      toast.error(error);
    } else {
      toast.success(succsess);
    }
    setLoading(false);
  };

  return (
    <>
      <div className="bg-secondary rounded-lg p-5 mb-5">
        <h3 className="text-lg font-bold mb-5">Profile Settings</h3>

        <div className="grid grid-cols-5 items-center my-2">
          <label htmlFor="email" className="col-span-1 max-sm:col-span-2">
            Email
          </label>
          <input
            id="email"
            disabled
            className="col-span-4 max-sm:col-span-3 py-1.5 px-2.5"
            value={newData.email}
            readOnly={true}
          />
        </div>
        <div className="grid grid-cols-5 items-center my-2">
          <label htmlFor="name" className="col-span-1 max-sm:col-span-2">
            Name
          </label>
          <input
            id="name"
            className="col-span-4 max-sm:col-span-3 py-1.5 px-2.5"
            value={newData.name}
            readOnly={false}
            onChange={(e) => {
              setnewData((prev: any) => ({
                ...prev,
                name: e.target.value,
              }));
            }}
          />
        </div>
        <div className="grid grid-cols-5 items-center my-2">
          <label htmlFor="username" className="col-span-1 max-sm:col-span-2">
            Username
          </label>
          <input
            id="username"
            className="col-span-4 max-sm:col-span-3 py-1.5 px-2.5"
            value={newData.username}
            readOnly={false}
            onChange={(e) => {
              setnewData((prev: any) => ({
                ...prev,
                username: e.target.value,
              }));
            }}
          />
        </div>
        <div className="flex justify-end gap-3 mt-3">
          <button
            onClick={() => {
              setnewData(userData);
            }}
            className={`${buttonVariants({variant: "outline"})}`}
          >
            cancel
          </button>
          <button className={`${buttonVariants()} ${loading ? "loading" : ""} block`} onClick={saveProfile}>
            <span></span>
            Save
          </button>
        </div>
      </div>
    </>
  );
}
