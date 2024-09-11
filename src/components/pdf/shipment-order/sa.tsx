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
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portDischarge,
        portDischargeId:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portDischarge?.id,
        portLoading:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portLoading,
        portLoadingId:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portLoading?.id,

        receipt:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.receipt,
        delivery:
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
    )?.vessel?.vesselName;
  }, [selectedShipmentOrder]);
  const connectingVessel = useMemo(() => {
    return mutatedData?.shipmentVesselDetail?.find(
      (item: any) => item.vesselType === "Connecting"
    )?.vessel?.vesselName;
  }, [selectedShipmentOrder]);
  const motherVessel = useMemo(() => {
    return mutatedData?.shipmentVesselDetail?.find(
      (item: any) => item.vesselType === "Mother"
    )?.vessel?.vesselName;
  }, [selectedShipmentOrder]);
  return (
    <div id="sa-print" className="customStyle body">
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
        }

        .container {
          margin: 10px;
          padding: 30px;
        }

        .header {
          padding: 20px;
          text-align: center;
        }

        .logo {
          max-width: 100px;
          margin-bottom: 10px;
        }

        .address {
          margin: 0;
          padding: 0;
        }

        .divider {
          border-top: 2px solid black;
          margin: 10px 0;
        }

        .header-content {
          text-align: center;
          margin-bottom: 20px;
        }

        .header-content h3 {
          text-decoration: underline;
        }

        .info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .info p {
          margin: 0;
        }

        .content {
          margin-bottom: 20px;
        }

        .content p {
          margin: 0;
        }

        .content strong {
          font-weight: bold;
        }

        .content em {
          text-decoration: underline;
        }

        .table-container {
          width: 100%;
          margin-bottom: 20px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        td {
          padding: 5px;
          vertical-align: top;
        }

        .label {
          width: 20%;
          font-weight: bold;
        }

        .right-column {
          font-weight: bold;
        }

        .signature-section {
          margin-top: 20px;
        }

        .signature-space {
          height: 75px;
        }

        .bold-text {
          font-weight: bold;
          text-decoration: underline;
        }

        .note {
          margin-top: 20px;
          font-size: 14px;
        }

        .note p {
          margin: 5px 0;
        }
      `}</style>
      <div className="container">
        <div className="header">
          <img
            src="https://via.placeholder.com/150"
            alt="Logo"
            className="logo"
            style={{ margin: "0 auto" }}
          />
          <h2>JAKARTA</h2>
          <p className="address">
            JL. BATU CEPER NO. 25, KEL. KEBON KELAPA, KEC. GAMBIR, JAKARTA PUSAT
            10120,
            <br />
            DKI JAKARTA, INDONESIA
          </p>
        </div>
        <div className="divider"></div>
        <div className="header-content">
          <h3>SHIPMENT ADVICE</h3>
        </div>

        <div className="info">
          <p>Ref. No. : {mutatedData?.shipmentAdviceRef}</p>
          <p>Date : {format(new Date(), "MMMM dd, yyyy")}</p>
        </div>

        <div className="content">
          <p>
            To : <strong>SIGMA CONTAINER LINE PTE LTD</strong>
          </p>
          <p>
            Attn :{" "}
            <strong>
              <em>Export Department</em>
            </strong>
          </p>
        </div>

        <div className="content">
          <p>The under mentioned shipment has been consigned to your complim</p>
          <p>
            Appreciate your render all necessary assistance to accomodate
            delivery/release to consignee(s), viz :
          </p>
        </div>

        <div className="table-container">
          <table>
            <tr>
              <td className="label">Shipper</td>
              <td className="value">
                :{" "}
                {mutatedData?.bookingConfirmation?.shipper
                  ? mutatedData?.bookingConfirmation?.shipper?.name
                  : ""}
              </td>
              <td className="label">etd</td>
              <td className="value">
                :{" "}
                {
                  mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                    ?.estimateTimeDelivery
                }
              </td>
            </tr>
            <tr>
              <td className="label">Consignee</td>
              <td className="value">
                : {mutatedData?.consignee ? mutatedData?.consignee?.name : ""}
              </td>
              <td className="label">etd </td>
              <td className="value">
                :{" "}
                {
                  mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                    ?.estimateTimeDelivery
                }
              </td>
            </tr>
            <tr>
              <td className="label">Feeder Vsl</td>
              <td className="value">: {feederVessel}</td>
              <td className="label">eta</td>
              <td className="value">
                :{" "}
                {
                  mutatedData.bookingConfirmation?.bookingConfirmationDetail
                    .estimateTimeArrival
                }
              </td>
            </tr>
            <tr>
              <td className="label">Connecting Vsl</td>
              <td className="value">: </td>
              <td className="right-column">{connectingVessel}</td>
            </tr>
            <tr>
              <td className="label">Mother Vsl</td>
              <td className="value">: </td>
              <td className="right-column">{motherVessel}</td>
            </tr>
            <tr>
              <td className="label">HB/L No</td>
              <td className="value">: {mutatedData?.blNumber}</td>
              <td className="label">freight</td>
              <td className="value">: {mutatedData?.freightStatusHBL}</td>
            </tr>
            <tr>
              <td className="label">Nos of BLs</td>
              <td className="value">: {mutatedData?.printSetting}</td>
              <td className="label">freight</td>
              <td className="value">: {mutatedData?.freightStatusOBL}</td>
            </tr>
            <tr>
              <td className="label">OB/L No</td>
              <td className="value">: {mutatedData?.oceanBLNumber}</td>
              <td className="right-column"></td>
            </tr>
            <tr>
              <td className="label">Nos of BLs</td>
              <td className="value">: {mutatedData?.printSetting}</td>
              <td className="right-column"></td>
            </tr>
            <tr>
              <td className="label">Invoice</td>
              <td className="value">: ?</td>
              <td className="right-column"></td>
            </tr>
            <tr>
              <td className="label">Remarks</td>
              <td className="value">:</td>
              <td className="right-column">{mutatedData?.remarks}</td>
            </tr>
          </table>
        </div>
        <div className="signature-section">
          <p>
            Please feel free to contact us if you should require any further
            assistance/inform
          </p>

          <p>Yours Very Truly,</p>

          <div className="signature-space"></div>

          <p className="bold-text">INDRA</p>

          <div className="note">
            <p>NB : Please confirm by fax acknowledgment of docume</p>
            <p>
              In event that BL stipulates Express Release or 3/3 original BLs
              surrendered.
            </p>
            <p>
              Please release the cargo only with due reconfirmation from our
              office.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
