"use client";

import {createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState} from "react";

type FileContextType = {
  files: File | null;
  setFiles: Dispatch<SetStateAction<File | null>>;
  fileContent: string;
  setFileContent: Dispatch<SetStateAction<string>>;
  clearFile: () => void;
};

const FileContext = createContext<FileContextType | undefined>(undefined);

export const FileProvider = ({children}: {children: ReactNode}) => {
  const [files, setFiles] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState("second");

  const clearFile = () => {
    setFileContent("");
    setFiles(null);
  };
  return (
    <FileContext.Provider value={{files, setFiles, fileContent, setFileContent, clearFile}}>
      {children}
    </FileContext.Provider>
  );
};

export const useFile = (): FileContextType => {
  const context = useContext(FileContext);
  if (!context) throw new Error("need file context provider");
  return context;
};
