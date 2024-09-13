"use client";
import { useParams } from "next/navigation";

import { useStore as useStoreShipmentOrder } from "@/stores/transactions/shipment-order/useStore";
import {
  DataShipmentDescriptionDetail,
  Data as DataShipmentOrder,
} from "@/stores/transactions/shipment-order/model";
import { LoadStatus } from "@/stores/transactions/shipment-order/enum";
import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { dateFormat } from "@/lib/utils";

export default function PageComponent() {
  const params = useParams();
  const { id } = params;
  const shipmentOrderStore = useStoreShipmentOrder();
  const { selectedData: selectedShipmentOrder } = shipmentOrderStore;
  const [mutatedData, setMutatedData] = useState(new DataShipmentOrder());
  useEffect(() => {
    if (typeof id === "string") {
      shipmentOrderStore.getDetail(id);
    }
  }, [id]);
  useEffect(() => {
    if (selectedShipmentOrder) {
      const arr = selectedShipmentOrder?.shipmentOrderNumber?.split(".");
      let code = arr?.shift();

      setMutatedData({
        ...selectedShipmentOrder,
        actualTimeArrival: selectedShipmentOrder?.actualTimeArrival
          ? selectedShipmentOrder.actualTimeArrival
          : format(new Date(), "yyyy-MM-dd"),
        actualTimeDelivery: selectedShipmentOrder?.actualTimeArrival
          ? selectedShipmentOrder.actualTimeArrival
          : format(new Date(), "yyyy-MM-dd"),
        issueDate: selectedShipmentOrder?.actualTimeArrival
          ? selectedShipmentOrder.actualTimeArrival
          : format(new Date(), "yyyy-MM-dd"),
        loadStatus: selectedShipmentOrder?.bookingConfirmation
          ?.bookingConfirmationDetail?.volumeType as LoadStatus,

        portDischarge:
          selectedShipmentOrder?.portDischarge ||
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portDischarge,
        portDischargeId:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portDischarge?.id,
        portLoading:
          selectedShipmentOrder?.portLoading ||
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portLoading,
        portLoadingId:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portLoading?.id,

        receipt:
          selectedShipmentOrder?.receipt ||
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.receipt,
        delivery:
          selectedShipmentOrder?.delivery ||
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.delivery,

        shipmentDescriptionDetail:
          selectedShipmentOrder?.shipmentDescriptionDetail
            ? selectedShipmentOrder.shipmentDescriptionDetail
            : [{ ...DataShipmentDescriptionDetail.getInstance() }],
        shipmentInstructionDetail: {
          ...selectedShipmentOrder?.shipmentInstructionDetail,
          shippingInstructionRef: `SI/${arr?.join(".")}/${code}/${format(
            new Date(),
            "yyyy"
          )}`,
          shipper: selectedShipmentOrder?.bookingConfirmation?.shipper,
          shipperAddress:
            selectedShipmentOrder?.bookingConfirmation?.shipper
              ?.contactAddress?.[0].address || "",
          consignee: selectedShipmentOrder?.bookingConfirmation?.consignee,
          consigneeAddress:
            selectedShipmentOrder?.bookingConfirmation?.consignee
              ?.contactAddress?.[0].address || "",
          party: selectedShipmentOrder?.bookingConfirmation?.bookingParty,
          partyAddress:
            selectedShipmentOrder?.bookingConfirmation?.bookingParty
              ?.contactAddress?.[0].address || "",
        },
      });
    }
  }, [selectedShipmentOrder]);

  const feederVessel = useMemo(() => {
    return mutatedData?.shipmentVesselDetail?.find(
      (item: any) => item.vesselType === "Feeder"
    );
  }, [selectedShipmentOrder]);
  const motherVessel = useMemo(() => {
    return mutatedData?.shipmentVesselDetail?.find(
      (item: any) => item.vesselType === "Mother"
    );
  }, [selectedShipmentOrder]);
  return (
    <div id="si-print" className="customStyle body">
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
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #fff;
        }

        .container {
          margin: 10px;
          padding: 20px;
        }

        .header {
          display: flex;
          justify-content: space-between;
        }

        .company-info {
          width: 65%;
        }

        .company-info h3 {
          margin-bottom: 10px;
          font-size: 1.2em;
        }

        .company-info p {
          margin: 5px 0;
        }

        .logo-content {
          width: 30%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .logo {
          width: 100%;
          text-align: center;
        }

        .logo img {
          width: 150px;
          height: 100px;
          background-color: #ddd;
        }

        .content {
          text-align: left;
          width: 100%;
        }

        .logo-content .section {
          text-align: center;
        }

        .content p {
          margin: 5px 0;
        }

        .content p strong {
          font-size: 1.2em;
        }

        .divider {
          border-bottom: 1px solid #000;
          margin: 10px 0;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        table,
        th,
        td {
          border: 1px solid #000;
        }

        th,
        td {
          padding: 8px;
          text-align: left;
        }

        th {
          font-weight: bold;
        }

        .section-title {
          font-weight: bold;
          text-align: center;
          padding: 10px 0;
        }

        .special-instruction {
          margin-bottom: 20px;
        }

        .footer {
          text-align: right;
          margin-top: 20px;
        }

        .signature-space {
          height: 50px;
          /* Adjust as needed for signature space */
        }

        .person-name {
          text-decoration: underline;
        }
      `}</style>
      <div className="container">
        <div className="header">
          <div className="company-info">
            <div className="section">
              <h3>Shipper</h3>
              <p>{mutatedData?.bookingConfirmation?.shipper?.name}</p>
              <p className="break-words">
                {mutatedData?.bookingConfirmation?.shipperAddress}
              </p>
            </div>

            <div className="divider"></div>

            <div className="section">
              <h3>Consignee</h3>
              <p>{mutatedData?.bookingConfirmation?.consignee?.name}</p>
              <p className="break-words">
                {mutatedData?.bookingConfirmation?.consigneeAddress}
              </p>
            </div>

            <div className="divider"></div>

            <div className="section">
              <h3>Notify Party</h3>
              <p>{mutatedData?.bookingConfirmation?.bookingParty?.name}</p>
              <p className="break-words">
                {mutatedData?.bookingConfirmation?.bookingPartyAddress}
              </p>
            </div>
          </div>

          <div className="logo-content">
            <div className="logo">
              <img
                src="https://via.placeholder.com/150x100.png?text=Logo+Placeholder"
                alt="Company Logo"
              />
            </div>
            <div className="content">
              <p>
                <strong>SHIPPING INSTRUCTION</strong>
              </p>
              <p>No. : {mutatedData.shipmentOrderNumber}</p>
              <p>
                To :{" "}
                {
                  mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                    ?.agent?.name
                }
              </p>
              <p>Attn :</p>
            </div>
            <div className="section">
              <p>
                Kindly arrange space and expedite this shipment with the details
                provided herewith:
              </p>
            </div>
          </div>
        </div>

        <table style={{ marginTop: "20px" }}>
          <tr>
            <th>Port of Loading</th>
            <th>Port of Discharge</th>
            <th>Place of Delivery</th>
          </tr>
          <tr>
            <td>
              {mutatedData?.portLoading?.city?.name},{" "}
              {mutatedData?.portLoading?.city?.country?.name}
            </td>
            <td>
              {mutatedData?.portDischarge?.city
                ? mutatedData?.portDischarge?.city?.name
                : ""}
              ,{" "}
              {mutatedData?.portDischarge?.city?.country
                ? mutatedData?.portDischarge?.city?.country?.name
                : ""}
            </td>
            <td>
              {mutatedData?.delivery ? mutatedData?.delivery?.name : ""},{" "}
              {mutatedData?.delivery?.country
                ? mutatedData?.delivery?.country?.name
                : ""}
            </td>
          </tr>
          <tr>
            <th>Feeder Vessel/Voy. No.</th>
            <th>E.T.D.</th>
            <th>E.T.A</th>
          </tr>
          <tr>
            <td>
              {feederVessel?.vessel?.vesselName}/{feederVessel?.voyage}
            </td>
            <td>
              {feederVessel?.estimateTimeDelivery
                ? dateFormat(feederVessel.estimateTimeDelivery)
                    .split("/")
                    .reverse()
                    .join("-")
                : " -"}
            </td>
            <td>
              {
                mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                  ?.estimateTimeArrival
              }
            </td>
          </tr>
          <tr>
            <th>Mother Vessel/Voy. No.</th>
            <th>E.T.D.</th>
            <th>E.T.A.</th>
          </tr>
          <tr>
            <td>
              {motherVessel?.vessel?.vesselName || "- "}/
              {motherVessel?.vessel?.vesselName || " -"}
            </td>
            <td>
              {motherVessel?.estimateTimeDelivery
                ? dateFormat(motherVessel.estimateTimeDelivery)
                    .split("/")
                    .reverse()
                    .join("-")
                : " -"}
            </td>
            <td>
              {motherVessel
                ? mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                    ?.estimateTimeArrival
                : "-"}
            </td>
          </tr>
          <tr>
            <th rowSpan={2}>Shipping Marks</th>
            <th rowSpan={2}>Nos. Pkgs & Description of Goods</th>
            <th rowSpan={2}>Weight/Meas.</th>
          </tr>
          <tr></tr>
          <tr>
            <td>
              {mutatedData?.shipmentDescriptionDetail?.map((item: any) => {
                return (
                  <div key={item.id}>
                    {item.markNumber}
                    <br />
                  </div>
                );
              })}
            </td>
            <td>
              {mutatedData?.shipmentDescriptionDetail?.map((item: any) => {
                return (
                  <div key={item.id}>
                    {item.descriptionGoods}
                    <br />
                  </div>
                );
              })}
            </td>
            <td>
              {mutatedData?.shipmentDescriptionDetail?.map((item: any) => {
                return (
                  <div key={item.id}>
                    {item.grossWeight}/{item.measurement}
                    <br />
                  </div>
                );
              })}
            </td>
          </tr>
          <tr>
            <th>Shipment Status</th>
            <th>Freight Agreed</th>
            <th>No. Original B/L</th>
          </tr>
          <tr>
            <td>{mutatedData?.bookingConfirmation?.shipmentStatus}</td>
            <td>{mutatedData?.freightStatusOBL}</td>
            <td>{mutatedData?.printSetting}</td>
          </tr>
          <tr>
            <th>Currency</th>
            <td colSpan={2}>{mutatedData?.currency}</td>
          </tr>
        </table>

        <div className="special-instruction">
          <br />
          <strong>Special Instruction:</strong>
          <br />
          {mutatedData?.shipmentInstructionDetail?.specialInstructionSI}
          <br />
          <br />
          <strong>Thank you for the kind attention and cooperation.</strong>
          <br />
        </div>

        <div className="footer">
          <p>JAKARTA, {format(new Date(), "MMMM dd, yyyy")}</p>
          <p>
            <strong>Yours Faithfully</strong>
          </p>
          <div className="signature-space"></div>
          <p>
            <strong className="person-name">INDRA</strong>
          </p>
        </div>

        <p>
          <strong>
            This booking is made as per shipper's instruction / information.
            <br />
            We remain unaccountable for the contents of the shipment / any{" "}
            <br /> discrepancies that should arise with port / customs
            authorities both at load / discharge port.
          </strong>
        </p>
      </div>
    </div>
  );
}
