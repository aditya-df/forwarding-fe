import DetailComponent from "@/components/transactions/estimate-profit-loss/detail";

export function generateStaticParams() {
  return [{ id: "test" }];
}

export default function DetailShipmentOrder() {
  return <DetailComponent />;
}
