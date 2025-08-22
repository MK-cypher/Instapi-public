"use client";
import {detleteApi, updateAPI} from "@/app/actions/apis";
import {useUser} from "@/components/context/UserContext";
import {Button} from "@/components/ui/button";
import {ApiDbData} from "@/lib/type";
import {formatDate} from "@/lib/utils";
import {
  Lock,
  Crown,
  ArrowRight,
  BarChart3,
  Calendar,
  Copy,
  Database,
  Eye,
  Globe,
  Save,
  Trash2,
  Key,
  RefreshCw,
  Shield,
  Terminal,
  EyeOff,
  CopyCheck,
  Info,
  KeyRoundIcon,
  Monitor,
} from "lucide-react";
import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";
import {toast} from "sonner";
import CustomEndpoint from "./CustomEndpoint";

const ApiConfigurationPage = ({apiData}: {apiData: ApiDbData}) => {
  const router = useRouter();
  const {user} = useUser();
  const [title, setTitle] = useState(apiData?.title || "");
  const [description, setDescription] = useState(apiData?.description || "");
  const [endpoint, setEndpoint] = useState(apiData?.endpoint || "");
  const [isActive, setIsActive] = useState(apiData?.is_active || false);
  const [data, setData] = useState(apiData?.data ? JSON.stringify(apiData.data, null, 2) : "");
  const [updateData, setUpdateData] = useState(false);
  const [loading, setLoading] = useState("");
  const [hasChanges, setHasChanges] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [token, setToken] = useState<string | null>(apiData?.token);
  const [coppied, setCoppied] = useState("");
  const [showUpgradeHint, setShowUpgradeHint] = useState(false);

  const handleFieldChange = (setter: any) => (value: any) => {
    setter(value);
  };

  const generateToken = () => {
    const prefix = "sk_live_";
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = prefix;
    for (let i = 0; i < 32; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setToken(result);
  };

  const copy = async (data: string, index: string) => {
    try {
      await navigator.clipboard.writeText(data);
      setCoppied(index);
      setTimeout(() => {
        setCoppied("");
      }, 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  useEffect(() => {
    if (
      title != apiData.title ||
      description != apiData.description ||
      endpoint != apiData.endpoint ||
      isActive != apiData.is_active ||
      data != JSON.stringify(apiData.data, null, 2) ||
      token != apiData.token
    ) {
      setHasChanges(true);
    } else setHasChanges(false);
  }, [title, description, endpoint, isActive, data, token]);

  const [dataSize, setDataSize] = useState(0);

  // Calculate size when component mounts or data changes
  useEffect(() => {
    if (apiData?.data) {
      const jsonString = JSON.stringify(apiData.data);
      const sizeInBytes = new Blob([jsonString]).size;
      setDataSize(sizeInBytes);
    }
  }, [apiData?.data]);

  // Helper function to format bytes
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const saveData = () => {
    try {
      JSON.parse(data);
      setUpdateData(!updateData);
    } catch (e) {
      toast.error("can't save the data! check the data format", {classNames: {error: "bg-red-500"}});
    }
  };

  const save = async () => {
    if (hasChanges) {
      setLoading("save");
      let cleanEndpoint = endpoint;
      if (!endpoint.startsWith("/")) {
        setEndpoint((prev) => "/" + prev);
        cleanEndpoint = "/" + endpoint;
      }
      const {error} = JSON.parse(
        await updateAPI(apiData.id, {title, description, endpoint: cleanEndpoint, data, is_active: isActive, token})
      );
      if (error) {
        toast.error(error);
      } else {
        toast.success("Changes have been save successfuly");
      }
      setHasChanges(false);
      setLoading("");
    } else {
      toast.success("Everything is up to date");
    }
  };

  const apiDelete = async () => {
    setLoading("delete");
    const {error} = JSON.parse(await detleteApi(apiData.id));
    if (error) {
      toast.error(error);
    } else {
      router.push("/dashboard");
    }

    setLoading("");
  };
  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex items-center justify-between mb-4 max-lg:flex-col max-lg:items-start max-lg:gap-5">
            <div className="flex items-center space-x-3">
              <Globe className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">API Configuration</h1>
                <p className="text-gray-500">Manage your API settings and monitor usage</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <div className="relative">
                <button
                  onClick={save}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 shadow-inner text-emerald-600 hover:text-emerald-700 border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 to-green-500/10 hover:from-emerald-500/30 hover:to-green-500/30 border ${
                    loading == "save" ? "loading" : ""
                  }`}
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                  <span></span>
                </button>
                {hasChanges ? (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 text-nowrap text-muted-foreground">
                    unsaved changes
                  </div>
                ) : (
                  <></>
                )}
              </div>
              <button
                onClick={apiDelete}
                className={`flex items-center space-x-2  px-4 py-2 rounded-lg transition-all duration-200 shadow-inner text-pink-600 hover:text-pink-700 border-pink-500/30 bg-gradient-to-r from-pink-500/10 to-red-500/10 hover:from-pink-500/30 hover:to-red-500/30 border ${
                  loading == "delete" ? "loading" : ""
                }`}
              >
                <Trash2 className="w-4 h-4" />
                Delete API
                <span></span>
              </button>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center space-x-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                apiData.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {apiData.is_active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Info className="text-blue-500" /> Basic Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                    Title
                  </label>
                  <input
                    id="title"
                    type="text"
                    value={title}
                    readOnly={false}
                    onChange={(e) => handleFieldChange(setTitle)(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter API title"
                  />
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    readOnly={false}
                    onChange={(e) => handleFieldChange(setDescription)(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe what this API does"
                  />
                </div>
                <div className="relative">
                  <label htmlFor="endpoint" className="flex items-center gap-3 text-sm font-medium text-gray-700 mb-2">
                    Custom Endpoint
                    <Crown className="w-4 h-4 text-amber-500" />
                  </label>
                  <CustomEndpoint>
                    <div className="flex">
                      <input
                        id="endpoint"
                        type="text"
                        disabled={!user.isSub}
                        value={endpoint}
                        readOnly={false}
                        onChange={(e) => handleFieldChange(setEndpoint)(e.target.value)}
                        onBlur={() => {
                          if (!endpoint.startsWith("/")) setEndpoint((prev) => "/" + prev);
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="/your-endpoint"
                      />
                    </div>
                  </CustomEndpoint>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-amber-600" />
                  <h2 className="text-lg font-semibold text-gray-900">API Security</h2>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Token Required</span>
                  <button
                    onClick={() => {
                      if (token) setToken(null);
                      else generateToken();
                    }}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      token ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        token ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {token ? (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <label htmlFor="token" className="block text-sm font-medium text-gray-700 mb-2">
                        Secret Token
                      </label>
                      <div className="flex items-center gap-3">
                        {apiData.token && apiData.token != token ? (
                          <Button
                            onClick={() => {
                              setToken(apiData.token);
                            }}
                            variant={"destructive"}
                          >
                            Reset
                          </Button>
                        ) : (
                          <></>
                        )}
                        <button
                          onClick={generateToken}
                          className="px-4 py-2 bg-blue-100 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-200 transition-colors flex items-center space-x-2"
                        >
                          <RefreshCw className="w-4 h-4" />
                          <span>Generate</span>
                        </button>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <div className="flex-1 flex items-center relative">
                        <input
                          id="token"
                          type={showToken ? "text" : "password"}
                          value={token}
                          readOnly={false}
                          onChange={(e) => handleFieldChange(setToken)(e.target.value)}
                          className="w-full text-muted-foreground pl-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                          placeholder="Enter or generate a secret token"
                        />
                        <button
                          onClick={() => {
                            setShowToken(!showToken);
                          }}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <button
                        onClick={() => {
                          copy(token, "token");
                        }}
                        className="p-2 text-gray-400 hover:text-gray-200 transition-colors"
                      >
                        {coppied == "token" ? <CopyCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <div className="flex items-start space-x-2">
                      <Key className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="text-amber-800 font-medium">Token Authentication Enabled</p>
                        <p className="text-amber-700 mt-1">
                          Requests to this API must include the token in the{" "}
                          <code className="bg-amber-100 px-1 rounded">Authorization</code> header or{" "}
                          <code className="bg-amber-100 px-1 rounded">token</code> query parameter.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                  <Shield className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">No Authentication Required</p>
                  <p className="text-gray-500 text-sm mt-1">This API is publicly accessible without any token</p>
                </div>
              )}
            </div>

            {/* API URL & Testing */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <KeyRoundIcon className="text-green-400" />
                API Access
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full API URL</label>
                  <div className="flex">
                    <input
                      type="text"
                      value={`${process.env.NEXT_PUBLIC_SITE_URL}/api${endpoint}`}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg bg-gray-50 text-gray-600"
                    />
                    <button
                      onClick={() => {
                        copy(`${process.env.NEXT_PUBLIC_SITE_URL}/api${endpoint}`, "endpoint-url");
                      }}
                      className="px-4 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg hover:bg-gray-200 transition-colors"
                    >
                      {coppied == "endpoint-url" ? (
                        <CopyCheck className="w-4 h-4 text-gray-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* cURL Command Section */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Terminal className="w-5 h-5 text-green-600" />
                <h2 className="text-lg font-semibold text-gray-900">cURL Example</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Basic GET Request</label>
                  <div className="relative">
                    <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto font-mono pt-10">
                      {token
                        ? `curl -X GET "${process.env.NEXT_PUBLIC_SITE_URL}/api${endpoint}" \\
  -H "Authorization: Bearer ${token}"`
                        : `curl -X GET "${process.env.NEXT_PUBLIC_SITE_URL}/api${endpoint}"`}
                    </pre>
                    <button
                      onClick={() => {
                        const textToCopy = token
                          ? `curl -X GET "${process.env.NEXT_PUBLIC_SITE_URL}/api${endpoint}" \\
  -H "Authorization: Bearer ${token}"`
                          : `curl -X GET "${process.env.NEXT_PUBLIC_SITE_URL}/api${endpoint}"`;
                        copy(textToCopy, "basic-request");
                      }}
                      className="absolute top-2 right-2 p-2 text-gray-400 hover:text-gray-200 transition-colors"
                    >
                      {coppied == "basic-request" ? <CopyCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {token && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alternative: Token as Query Parameter
                    </label>
                    <div className="relative">
                      <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto font-mono pt-10">
                        {`curl -X GET "${process.env.NEXT_PUBLIC_SITE_URL}/api${endpoint}?token=${token}"`}
                      </pre>
                      <button
                        onClick={() => {
                          copy(
                            `curl -X GET "${process.env.NEXT_PUBLIC_SITE_URL}/api${endpoint}?token=${token}"`,
                            "alternative-request"
                          );
                        }}
                        className="absolute top-2 right-2 p-2 text-gray-400 hover:text-gray-200 transition-colors"
                      >
                        {coppied == "alternative-request" ? (
                          <CopyCheck className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Data Preview */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Monitor className="text-blue-400" />
                  Data Preview
                </h2>
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-500">{apiData.data.length} records</span>
                </div>
              </div>
              <div className={`bg-gray-50 rounded-lg p-4 ${updateData ? "" : "max-h-64"} overflow-auto`}>
                {updateData ? (
                  <textarea
                    name="data"
                    id="data"
                    rows={8}
                    readOnly={false}
                    onChange={(e) => handleFieldChange(setData)(e.target.value)}
                    value={data}
                  ></textarea>
                ) : (
                  <pre className="text-sm text-gray-700">{data}</pre>
                )}
              </div>
              <div className="mt-4 flex space-x-3">
                {updateData ? (
                  <div className="flex items-center gap-3">
                    <Button onClick={saveData}>Save</Button>
                    <Button
                      variant={"destructive"}
                      onClick={() => {
                        setUpdateData(false);
                        setData(apiData?.data ? JSON.stringify(apiData.data, null, 2) : "");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setUpdateData(!updateData);
                    }}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Update Data
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Settings */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Requests</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Requests</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {apiData.requests ? apiData.requests.toLocaleString() : 0}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">This Month</span>
                  <span className="text-lg font-semibold text-gray-900">{apiData.monthlyRequests}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Today</span>
                  <span className="text-lg font-semibold text-gray-900">{apiData.dailyRequests}</span>
                </div>
                
              </div>
            </div>

            {/* API Settings */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gray-700 font-medium">API Status</span>
                    <p className="text-sm text-gray-500">Enable or disable this API</p>
                  </div>
                  <button
                    onClick={() => handleFieldChange(setIsActive)(!isActive)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      isActive ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        isActive ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Metadata */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Metadata</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-500">Created:</span>
                  <span className="text-gray-700">{formatDate(apiData.created_at, false)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-500">Updated:</span>
                  <span className="text-gray-700">
                    {apiData.updated_at ? formatDate(apiData.updated_at, false) : ""}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-500">Data size:</span>
                  <span className="text-gray-700">{formatBytes(dataSize)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiConfigurationPage;
