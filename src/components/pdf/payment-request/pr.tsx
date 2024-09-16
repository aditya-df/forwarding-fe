"use client";
import { useParams } from "next/navigation";

import { useStore as useStoreShipmentOrder } from "@/stores/transactions/shipment-order/useStore";
import { Data as DataPaymentRequest } from "@/stores/transactions/payment-request/model";
import { LoadStatus } from "@/stores/transactions/shipment-order/enum";
import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { useStore as useStorePaymentRequest } from "@/stores/transactions/payment-request/useStore";
import useStoreData from "@/hooks/general/useStoreData";
import { formatNumber } from "@/lib/utils";
import { ToWords } from "to-words";

export default function PageComponent() {
  const { id } = useParams();
  const { pagination } = useStoreData(useStorePaymentRequest());
  const shipmentOrderStore = useStoreShipmentOrder();

  const [mutatedData, setMutatedData] = useState(new DataPaymentRequest());
  useEffect(() => {
    async function fetchData(id: any) {
      const response = await pagination.getDetail(id);
      setMutatedData(response);
    }
    if (
      ((pagination.selectedData && pagination.selectedData.id) || id) &&
      !("id" in mutatedData)
    ) {
      fetchData(pagination.selectedData?.id || id);
    }
  }, [pagination.selectedData, id]);

  const feederVessel = useMemo(() => {
    return mutatedData?.shipmentOrder?.shipmentVesselDetail?.find(
      (item: any) => item.vesselType === "Feeder"
    );
  }, [pagination.selectedData]);

  const totalUsd = useMemo(() => {
    return mutatedData?.incomeCostItem.reduce(
      (total, item) => total + (item.convertedUSD ?? 0),
      0
    );
  }, [mutatedData.incomeCostItem]);
  const totalIdr = useMemo(() => {
    return mutatedData?.incomeCostItem.reduce(
      (total, item) => total + (item.convertedIDR ?? 0),
      0
    );
  }, [mutatedData.incomeCostItem]);
  const totalTax = useMemo(() => {
    return mutatedData?.incomeCostItem.reduce(
      (total, item) => total + (item.totalTax ?? 0),
      0
    );
  }, [mutatedData.incomeCostItem]);
  const toWords = new ToWords({
    localeCode: "en-US",
    converterOptions: {
      currency: false,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: false,
    },
  });
  return (
    <div
      id="pr-print"
      className="customStyle body"
      style={{ paddingBottom: "20px" }}
    >
      <style jsx>{`
        p {
          margin: 0;
          padding: 0;
          line-height: 1;
        }

        h1,
        h2,
        h3,
        h4,
        h5,
        h6 {
          margin-top: 0;
          margin-bottom: 0.5em;
          font-weight: bold;
          line-height: 1.2;
        }

        h1 {
          font-size: 2.1em;
        }

        h2 {
          font-size: 1.7em;
        }

        h3 {
          font-size: 1.5em;
        }

        h4 {
          font-size: 1.3em;
        }

        h5 {
          font-size: 1.1em;
        }

        h6 {
          font-size: 1em;
        }

        .customStyle {
          all: unset; /* Unsets most styles */
        }

        .body {
          font-family: Arial, sans-serif;
          font-size: 75%;
        }

        h1,
        h2,
        h3,
        h4,
        h5,
        h6,
        p {
          margin: 0;
        }
        .container {
          width: 100%;
          padding: 20px;
        }
        .header,
        .footer {
          text-align: center;
          font-weight: bold;
          margin-bottom: 20px;
        }
        .content {
          margin-bottom: 20px;
        }
        .content div {
          margin-bottom: 10px;
        }
        .approved-by,
        .supervised-by {
          margin-top: 40px;
        }
      `}</style>

      <div className="container">
        <h5 className="font-serif !mb-4">PT. JARINGAN LOGISTIK SEMESTA</h5>
        <div className="header">
          <h3 className="underline font-serif !mb-1">PAYMENT REQUEST</h3>
          <p>No. {mutatedData?.referenceNumber}</p>
        </div>

        <div className="content grid grid-cols-3">
          <div className="col-start-3 grid grid-cols-3">
            <p>DN Vendor</p>
            <p className="col-span-2">: </p>
          </div>
          <section className="grid grid-rows-3">
            <div className="grid grid-cols-3">
              <p>Vessel</p>
              <p className="col-span-2">
                :{" "}
                <span className=" font-bold underline">
                  {feederVessel?.vessel?.vesselName}
                </span>
              </p>
            </div>
            <div className="grid grid-cols-3">
              <p>Payment To</p>
              <p className="col-span-2">
                :{" "}
                <span className=" font-bold underline">
                  {mutatedData?.customer?.name}
                </span>
              </p>
            </div>
            <div className="grid grid-cols-3">
              <p>Shipper</p>
              <p className="col-span-2">
                :{" "}
                <span className=" font-bold underline">
                  {mutatedData?.shipmentOrder?.shipper?.name}
                </span>
              </p>
            </div>
          </section>
          <section className="grid grid-rows-3">
            <div className="grid grid-cols-3">
              <p>ETD</p>
              <p className="col-span-2">
                :{" "}
                {format(
                  mutatedData?.shipmentOrder?.bookingConfirmation
                    ?.bookingConfirmationDetail.estimateTimeDelivery ||
                    new Date(),
                  "MMMM dd, yyyy"
                )}
              </p>
            </div>
            <div className="row-start-3 grid grid-cols-3">
              <p>MBL / OBL</p>
              <p className="col-span-2">
                : {mutatedData?.shipmentOrder?.oceanBLNumber}
              </p>
            </div>
          </section>
          <section className="grid grid-rows-3">
            <div className="grid grid-cols-3">
              <p>ETA</p>
              <p className="col-span-2">
                :{" "}
                {format(
                  mutatedData?.shipmentOrder?.bookingConfirmation
                    ?.bookingConfirmationDetail.estimateTimeArrival ||
                    new Date(),
                  "MMMM dd, yyyy"
                )}
              </p>
            </div>
            <div className="grid grid-cols-3">
              <p>Destination</p>
              <p className="col-span-2">
                : {mutatedData?.shipmentOrder?.delivery?.name}
              </p>
            </div>
            <div className="grid grid-cols-3">
              <p>Date</p>
              <p className="col-span-2">
                :{" "}
                <span className=" font-bold">
                  {format(new Date(), "MMMM dd, yyyy")}
                </span>
              </p>
            </div>
          </section>
        </div>

        <table className="w-full">
          <tr className="border-t text-right border-black">
            <th className="py-1 text-left">Description</th>
            <th className="py-1 w-[10%]">USD</th>
            <th className="py-1 w-[10%]">IDR</th>
            <th className="py-1 w-[10%]">VAT</th>
          </tr>
          {mutatedData?.incomeCostItem.map((item) => {
            return (
              <tr className="text-right">
                <td className="py-1 text-left border-y border-black">
                  <p>{item.description}</p>
                </td>
                <td className="py-1 border-y border-black">
                  <b>{formatNumber(item.convertedUSD?.toString() || "")}</b>
                </td>
                <td className="py-1 border-y border-black">
                  <b>{formatNumber(item.convertedIDR?.toString() || "")}</b>
                </td>
                <td className="py-1 border-y border-black">
                  <b>{formatNumber(item.totalTax?.toString() || "")}</b>
                </td>
              </tr>
            );
          })}

          <tr className="text-right">
            <td className="pr-4 font-bold">
              <p>TOTAL :</p>
            </td>
            <td>
              <b>{formatNumber(totalUsd.toString())}</b>
            </td>
            <td>
              <b>{formatNumber(totalIdr.toString())}</b>
            </td>
            <td>
              <b>{formatNumber(totalTax.toString())}</b>
            </td>
          </tr>
        </table>

        <div className="my-4">
          <p>Say: IDR {toWords.convert(totalIdr)}</p>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="grid grid-rows-3">
            <p>Request by,</p>
            <p className="row-start-3 underline">CS</p>
          </div>
          <div className="grid grid-rows-3">
            <p>Supervised by,</p>
            <div className="row-start-3 border-b border-black w-[70%]" />
          </div>
          <div className="grid grid-rows-3">
            <p>Approved by,</p>
            <div className="row-start-3 border-b border-black w-[70%]" />
          </div>
          <div className="grid grid-rows-3">
            <p>Approved by General Manager</p>
            <div className="row-start-3 border-b border-black w-[70%]" />
          </div>
        </div>
      </div>
    </div>
  );
}
