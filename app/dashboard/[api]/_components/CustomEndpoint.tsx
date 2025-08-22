import {useUser} from "@/components/context/UserContext";
import SubModal from "@/components/pricing/SubModal";
import {Dialog, DialogTrigger} from "@/components/ui/dialog";
import {ArrowRight, Crown} from "lucide-react";
import {ReactElement, useState} from "react";

export default function CustomEndpoint({children}: {children: ReactElement}) {
  const {user} = useUser();
  const [showUpgradeHint, setShowUpgradeHint] = useState(false);

  return (
    <div className="relative">
      {children}

      {!user.isSub && (
        <>
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-amber-50/90 to-yellow-50/90 backdrop-blur-[1px] rounded border-2 border-dashed border-amber-300/60 cursor-pointer transition-all duration-200 hover:from-amber-100/90 hover:to-yellow-100/90 hover:border-amber-400/80"
            onClick={() => setShowUpgradeHint(!showUpgradeHint)}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm border border-amber-200/50 px-3 py-2 flex items-center gap-2 text-amber-700 hover:bg-white/95 transition-colors">
                <Crown className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium">Pro Feature</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* Upgrade tooltip */}
          {showUpgradeHint && (
            <div className="absolute top-full left-0 mt-2 z-50 w-72 bg-white rounded-lg shadow-xl border border-gray-200 p-4 animate-in slide-in-from-top-2 duration-200">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-amber-400 to-yellow-500 p-2 rounded-lg">
                  <Crown className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Upgrade to Pro</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    This feature is available with a Pro subscription. Unlock advanced capabilities and customize your
                    endpoints.
                  </p>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger
                        className={`bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors flex items-center gap-2`}
                      >
                        <Crown className="w-3 h-3" />
                        Upgrade Now
                      </DialogTrigger>
                      <SubModal />
                    </Dialog>
                  </div>
                </div>
              </div>

              {/* Arrow pointing up */}
              <div className="absolute -top-2 left-6 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45"></div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
