import {clsx, type ClassValue} from "clsx";
import {twMerge} from "tailwind-merge";
import Papa from "papaparse";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const fadeInUp = {
  initial: {opacity: 0, y: 60},
  animate: {opacity: 1, y: 0},
  transition: {duration: 0.6},
};

export const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const dateFormat = (timestamp: string) => {
  const date = new Date(timestamp);

  // Using Intl.DateTimeFormat
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
  return formatter.format(date);
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  const k = 1024;

  // Find the appropriate unit level
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  // Convert to the unit and round to 2 decimal places
  const size = parseFloat((bytes / Math.pow(k, i)).toFixed(2));

  return `${size} ${units[i]}`;
};

export const monthDayYear = (date: Date) => {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const day = date.getDate();
  const monthIndex = date.getMonth();
  const year = date.getFullYear();

  return monthNames[monthIndex] + " " + day + ", " + year;
};

export const formatDate = (timestampz: string, full = true) => {
  const date = new Date(timestampz);
  if (full) {
    return (
      date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }) +
      " - " +
      date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    );
  } else {
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }
};

export const parseCSV = async (file: File) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      complete: (results) => {
        // Clean the data
        const cleanedData = results.data.map((row: any) => {
          const cleanRow: any = {};
          Object.keys(row).forEach((key) => {
            // Remove invisible characters and trim spaces
            const cleanKey = key.replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
            cleanRow[cleanKey] = row[key];
          });
          return cleanRow;
        });
        resolve(cleanedData);
      },
      error: (error) => {
        reject(error);
      },
      header: true,
      skipEmptyLines: true,
    });
  });
};

export const cleanData = (data: any) => {
  if (Array.isArray(data)) {
    return data.map((item) => {
      if (typeof item === "object" && item !== null) {
        const cleanItem: any = {};
        Object.keys(item).forEach((key) => {
          // Remove invisible Unicode characters and trim
          const cleanKey = key.replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
          cleanItem[cleanKey] = item[key];
        });
        return cleanItem;
      }
      return item;
    });
  }
  return data;
};
