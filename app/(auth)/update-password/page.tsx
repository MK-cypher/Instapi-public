import React from "react";
import ResetPass from "../components/ResetPass";

export default async function page({searchParams}: {searchParams: any}) {
  const {code}: {code: string} = await searchParams;
  return <ResetPass code={code} />;
}
