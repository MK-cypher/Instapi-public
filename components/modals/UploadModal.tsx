"use client";

import {Upload} from "lucide-react";
import {Button} from "../ui/button";
import {DialogTitle} from "../ui/dialog";
import {FileUpload} from "../ui/FileUploader";
import {useState} from "react";
import {useFile} from "../context/FileContext";
import {cleanData, parseCSV} from "@/lib/utils";
import {APIGenerate} from "@/app/actions/apis";
import {toast} from "sonner";
import {useRouter} from "next/navigation";

export default function UploadModal() {
  const {files, setFiles, setFileContent} = useFile();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleFileUpload = (uplaodedFiles: File[]) => {
    if (
      uplaodedFiles.length &&
      uplaodedFiles[uplaodedFiles.length - 1].type != "application/json" &&
      uplaodedFiles[uplaodedFiles.length - 1].type != "text/csv"
    ) {
      toast.error("Wrong File Type");
      return;
    }
    const newFile = uplaodedFiles[uplaodedFiles.length - 1];
    setFiles(newFile);
  };

  const generateApi = async () => {
    if (!files) return;
    setLoading(true);
    try {
      let data;
      if (files.name.endsWith(".json")) {
        const content = await files.text();
        data = JSON.parse(content);
        data = cleanData(data);
      } else if (files.name.endsWith(".csv")) {
        data = await parseCSV(files);
      }
      const dataString = JSON.stringify(data);
      setFileContent(dataString);
      const {error, description, cta, id} = await APIGenerate(dataString);
      if (error) {
        toast.error(error, {
          description,
          action: {
            label: cta,
            onClick: () => {
              router.push("/dashboard/billing");
            },
          },
        });
      } else {
        toast.success("Your API has been created");
        router.push("/dashboard/" + id);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Error processing file:", error);
    }
  };
  return (
    <>
      <DialogTitle className="text-center mb-5">Upload Your File</DialogTitle>
      <div className="w-full max-w-4xl mx-auto border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
        <FileUpload onChange={handleFileUpload} />
      </div>
      <Button className={loading ? "loading" : ""} onClick={generateApi} disabled={files ? false : true}>
        <span></span>
        {files ? "Generate API" : "Upload a file to Generate API"}
      </Button>
    </>
  );
}
