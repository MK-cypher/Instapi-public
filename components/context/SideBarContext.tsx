"use client";

import {createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState} from "react";

type SideBarContextType = {
  navOpen: boolean;
  setNavOpen: Dispatch<SetStateAction<boolean>>;
};

const SideBarContext = createContext<SideBarContextType | undefined>(undefined);

export const SideBarProvider = ({children}: {children: ReactNode}) => {
  const [navOpen, setNavOpen] = useState(false);
  return <SideBarContext.Provider value={{navOpen, setNavOpen}}>{children}</SideBarContext.Provider>;
};

export const useSideBar = (): SideBarContextType => {
  const context = useContext(SideBarContext);
  if (!context) throw new Error("need SideBar context provider");
  return context;
};
