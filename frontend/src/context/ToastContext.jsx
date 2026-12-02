
import { createContext, useContext, useState } from "react";
import { CheckCircle2, X, XCircle } from "lucide-react";
import { Link } from "react-router-dom";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, link = null, type = "success") => {
    const id = Date.now() + Math.random();

    setToasts((prev) => [
      ...prev,
      { id, message, link, type },
    ]);

    setTimeout(() => {
      setToasts((prev) =>
        prev.filter((toast) => toast.id !== id)
      );
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts((prev) =>
      prev.filter((toast) => toast.id !== id)
    );
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* TIP: Global notification container - bottom right */}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-3">
        {toasts.map((toast) => {
          const isError = toast.type === "error";

          return (
            <div
              key={toast.id}
              className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 animate-in slide-in-from-right duration-300"
            >
              <div className="flex items-start gap-3">
                {/* TIP: Green icon for success, red icon for removal */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    isError ? "bg-red-100" : "bg-green-100"
                  }`}
                >
                  {isError ? (
                    <XCircle size={22} className="text-red-600" />
                  ) : (
                    <CheckCircle2 size={22} className="text-green-600" />
                  )}
                </div>

                {/* Notification Message */}
                <div className="flex-1 pt-1">
                  <p
                    className={`text-sm font-semibold ${
                      isError ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {isError ? "Removed!" : "Success!"}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {toast.message}
                  </p>

                  {toast.link && (
                    <Link
                      to={toast.link.path}
                      onClick={() => removeToast(toast.id)}
                      className="text-sm text-blue-600 font-semibold mt-3 inline-flex items-center gap-1 hover:text-blue-700 transition-colors"
                    >
                      {toast.link.text} →
                    </Link>
                  )}
                </div>

                {/* Close Button */}
                <button
                  onClick={() => removeToast(toast.id)}
                  aria-label="Close notification"
                  className="text-gray-400 hover:text-gray-700 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* TIP: Progress bar changes color based on notification type */}
              <div className="h-1 bg-gray-100 rounded-full mt-4 overflow-hidden">
                <div
                  className={`h-full rounded-full animate-[shrink_3.5s_linear_forwards] ${
                    isError ? "bg-red-500" : "bg-green-500"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
};
