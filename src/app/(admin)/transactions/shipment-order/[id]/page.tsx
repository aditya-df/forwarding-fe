import DetailComponent from "@/components/transactions/shipment-order/detail";

export function generateStaticParams() {
  return [{ id: "test" }];
}

export default function DetailShipmentOrder() {
  return <DetailComponent />;
}
