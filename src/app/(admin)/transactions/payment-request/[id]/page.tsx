import DetailComponent from "@/components/transactions/payment-request/detail";

export function generateStaticParams() {
  return [{ id: "test" }];
}

export default function DetailShipmentOrder() {
  return <DetailComponent />;
}
