import { CircleAlert, CircleCheck } from "lucide-react";

export default function FormStatus({ type, children }) {
  if (!children) return null;
  const Icon = type === "success" ? CircleCheck : CircleAlert;
  return (
    <div className={`form-status form-status--${type}`} role={type === "success" ? "status" : "alert"}>
      <Icon size={20} aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
