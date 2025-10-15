import { LoaderCircle } from "lucide-react";

function LoadingSpinner({ message, size }: { message: string; size?: number }) {
  return (
    <div>
      <div className="flex justify-center items-center h-screen gap-2">
        <div className="animate-spin rounded-full">
          <LoaderCircle size={size} />
        </div>
        <p className="text-gray-600">{message}</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;
