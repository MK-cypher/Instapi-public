"use client";
import React, {useState} from "react";
import {Copy, Activity, Calendar, Settings, CopyCheck, Pen} from "lucide-react";
import {APIEndpoint} from "@/lib/type";
import Link from "next/link";
import {formatDate} from "@/lib/utils";

const ApiEndpointCard = ({item}: {item: APIEndpoint}) => {
  const [coppied, setCoppied] = useState(false);
  const handleCopy = () => {
    setCoppied(true);
    navigator.clipboard.writeText(process.env.NEXT_PUBLIC_SITE_URL + "/api" + item.endpoint);
    setTimeout(() => {
      setCoppied(false);
    }, 2000);
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.01] w-full">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-start gap-1">
          <h3 className="text-lg font-semibold text-slate-800 capitalize">{item.title}</h3>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>
        <Link href={"/dashboard/" + item.id}>
          <Pen className="text-blue-600 hover:text-blue-400" size={18} />
        </Link>
      </div>

      {/* Endpoint */}
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Endpoint</label>
        <div className="flex items-center justify-between bg-white rounded-lg px-3 py-2 mt-1 border border-slate-200">
          <code className="text-sm font-mono text-slate-700 flex-1 text-ellipsis overflow-hidden min-h-5">
            {item.endpoint ? item.endpoint : ""}
          </code>
          {item.endpoint ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCopy();
              }}
              className="ml-2 p-1 hover:bg-slate-100 rounded transition-colors"
              title="Copy endpoint"
            >
              {coppied ? <CopyCheck className="w-4 h-4 text-slate-500" /> : <Copy className="w-4 h-4 text-slate-500" />}
            </button>
          ) : (
            <></>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="mb-4">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Requests</label>
        <div className="flex items-center mt-1">
          <Activity className="w-4 h-4 text-blue-500 mr-2" />
          <span className="text-2xl font-bold text-slate-800">
            {item.requests ? item.requests.toLocaleString() : 0}
          </span>
        </div>
      </div>

      {/* Timestamp */}
      <div className="flex items-center text-xs text-slate-500 pt-3 border-t border-slate-200">
        <Calendar className="w-3 h-3 mr-1" />
        {formatDate(item.created_at)}
      </div>
    </div>
  );
};

export default ApiEndpointCard;
