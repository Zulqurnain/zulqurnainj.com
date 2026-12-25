import { AiEmployeeView, aiEmployeeMetadata } from "@/views/AiEmployeeView";

export const metadata = aiEmployeeMetadata("id");

export default function AiEmployeePage() {
  return <AiEmployeeView locale="id" />;
}
