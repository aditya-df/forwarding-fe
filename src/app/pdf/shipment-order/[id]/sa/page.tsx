import dynamic from "next/dynamic";

const DynamicPageComponent = dynamic(
  () => import("@/components/pdf/shipment-order/sa"),
  { ssr: false }
);

export function generateStaticParams() {
  return [{ id: "test" }];
}

export default function Page() {
  return <DynamicPageComponent />;
}
