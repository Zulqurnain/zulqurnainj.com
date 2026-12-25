import { AiEmployeeView, aiEmployeeMetadata } from "@/views/AiEmployeeView";

export const metadata = aiEmployeeMetadata("en");

export default function AiEmployeePage() {
  return <AiEmployeeView locale="en" />;
}
