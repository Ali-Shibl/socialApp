import { DotLoader } from "react-spinners";

export default function Loading() {
  return (
    <div className="py-9 flex items-center justify-center">
      <DotLoader color="#3b82f6" size={60} />
    </div>
  );
}
