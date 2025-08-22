"use client";

import {updatePassword} from "@/app/(auth)/actions";
import {useState} from "react";
import {toast} from "sonner";
import {useUser} from "./context/UserContext";
import {buttonVariants} from "./ui/button";

interface password {
  password: string;
  newPassword: string;
  confirmPassword: string;
}

export default function PasswordUpdate() {
  const {user: userData} = useUser();
  const [loading, setLoading] = useState(false);
  const [Password, setPassword] = useState<password>({
    password: "",
    newPassword: "",
    confirmPassword: "",
  });

  const savePassword = async () => {
    setLoading(true);
    const valuesCheck = Object.values(Password).every((value) => value.length >= 6);
    if (valuesCheck) {
      if (Password.newPassword == Password.confirmPassword) {
        const {error, success} = JSON.parse(await updatePassword(Password));
        if (error) {
          toast.error(error);
        } else {
          toast.success(success);
        }
      } else {
        toast.error("password no not match");
      }
    } else {
      toast.error("password must be between 6 and 30 characters");
    }
    setLoading(false);
  };

  return (
    <>
      {userData.provider == "email" && (
        <div className="bg-secondary rounded-lg p-5 mb-5">
          <h3 className="text-lg font-bold mb-5">Password</h3>
          <div className="grid grid-cols-5 items-center my-2">
            <label htmlFor="password" className="col-span-1 max-sm:col-span-2">
              Password
            </label>
            <input
              id="password"
              className="col-span-4 max-sm:col-span-3 py-1.5 px-2.5 "
              placeholder="******"
              onChange={(e) => {
                setPassword((prev: password) => ({
                  ...prev,
                  password: e.target.value,
                }));
              }}
            />
          </div>
          <div className="grid grid-cols-5 items-center my-2">
            <label htmlFor="new-password" className="col-span-1 max-sm:col-span-2">
              New Password
            </label>
            <input
              id="new-password"
              className="col-span-4 max-sm:col-span-3 py-1.5 px-2.5"
              placeholder="******"
              onChange={(e) => {
                setPassword((prev: password) => ({
                  ...prev,
                  newPassword: e.target.value,
                }));
              }}
            />
          </div>
          <div className="grid grid-cols-5 items-center my-2">
            <label htmlFor="confirm-password" className="col-span-1 max-sm:col-span-2">
              Confirm New Password
            </label>
            <input
              id="confirm-password"
              className="col-span-4 max-sm:col-span-3 py-1.5 px-2.5"
              placeholder="******"
              onChange={(e) => {
                setPassword((prev: password) => ({
                  ...prev,
                  confirmPassword: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex justify-end gap-3 mt-3">
            <button
              className={`${buttonVariants({variant: "outline"})}`}
              onClick={() => {
                setPassword({
                  password: "",
                  newPassword: "",
                  confirmPassword: "",
                });
              }}
            >
              cancel
            </button>
            <button className={`${buttonVariants()} ${loading ? "loading" : ""}`} onClick={savePassword}>
              Save
              <span></span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
