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
    <div id="do-print" className="customStyle body">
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
        }

        body {
          font-family: Arial, sans-serif;
          font-size: 12px;
          margin: 20px;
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
        .content-header {
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-gap: 10px;
        }
        .shipment-content,
        .consignee-content,
        .nparty-content,
        .vessel-info,
        .source-info {
          border-top: 1px solid black;
          margin-bottom: 10px;
        }
        .shipment-content h4,
        .consignee-content h4,
        .nparty-content h4,
        .vessel-info h4,
        .source-info h4,
        .content-primary h4 {
          margin-bottom: 8px;
          margin-top: 8px;
        }
        .bl-information {
          display: flex;
          justify-content: end;
        }
        .bl-information table {
          width: 100%;
        }
        .bl-title {
          margin-top: 15px;
          text-align: center;
        }
        .source-detail {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-gap: 10px;
        }
        .container-info {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          grid-gap: 10px;
        }
        .content-primary {
          margin-top: 10px;
        }
        .port-information {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          border-top: 1px solid black;
        }
        .table-description {
          margin-top: 10px;
          border-top: 1px solid black;
          border-bottom: 1px solid black;
          width: 100%;
        }
        .container-info-title {
          border-right: 1px solid black;
        }
        .container-info-body {
          grid-column: span 2;
        }
        .footer {
          border-top: 1px solid black;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .footer-left-panel {
          border-right: 1px solid black;
        }
        .destination-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .destination-detail {
          border-right: 1px solid black;
        }
        .service-type {
          margin-left: 10px;
        }
        .freight-info {
          border-top: 1px solid black;
          grid-column: span 1;
        }
        .freight-detail {
          border-top: 1px solid black;
          grid-template-columns: 1fr 1fr;
          display: grid;
        }
        .freight-amount {
          border-right: 1px solid black;
        }
        .freight-payable {
          margin-left: 10px;
        }
        .delivery-agent {
          border-top: 1px solid black;
          border-bottom: 1px solid black;
          grid-column: span 1;
        }
        .footer-right-panel {
          border-right: 1px solid black;
          display: flex;
          flex-direction: column;
        }
        .shipped-info {
          padding-left: 10px;
          padding-top: 10px;
        }
        .message {
          padding-left: 10px;
          padding-top: 10px;
          border-top: 1px solid black;
          flex-grow: 1;
        }
        .issue-info {
          padding-left: 10px;
          padding-bottom: 13px;
          border-top: 1px solid black;
          border-bottom: 1px solid black;
        }
      `}</style>
      <div className="content-header">
        <div>
          <div className="shipment-content">
            <h4>Shipper</h4>
            <p>
              {mutatedData?.bookingConfirmation?.shipper
                ? mutatedData?.bookingConfirmation?.shipper?.name
                : ""}
            </p>
            <p>{mutatedData?.bookingConfirmation?.shipperAddress}</p>
          </div>
          <div className="consignee-content">
            <h4>Consignee</h4>
            <p>
              {mutatedData?.bookingConfirmation?.consignee
                ? mutatedData?.bookingConfirmation?.consignee?.name
                : ""}
            </p>
            <p className="break-words">
              {mutatedData?.bookingConfirmation?.consigneeAddress}
            </p>
          </div>
          <div className="nparty-content">
            <h4>Notify Party</h4>
            <p>{mutatedData?.bookingConfirmation?.bookingParty?.name}</p>
          </div>
          <div className="vessel-info">
            <h4>Ocean Vessel/Voy.No</h4>
            <p>{feederVessel}</p>
          </div>
          <div className="source-info">
            <div className="source-detail">
              <div>
                <h4>Port of Loading</h4>
                <p>
                  {mutatedData?.portLoading?.city
                    ? mutatedData?.portLoading?.city?.name
                    : ""}
                  ,{" "}
                  {mutatedData?.portLoading?.city?.country
                    ? mutatedData?.portLoading?.city?.country?.name
                    : ""}
                </p>
              </div>
              <div>
                <h4>Port of Discharge</h4>
                <p>
                  {mutatedData?.portDischarge?.city
                    ? mutatedData?.portDischarge?.city?.name
                    : ""}
                  ,{" "}
                  {mutatedData?.portDischarge?.city?.country
                    ? mutatedData?.portDischarge?.city?.country?.name
                    : ""}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="bl-information">
            <table border={1} cellSpacing={0} cellPadding={5}>
              <tr>
                <td style={{ width: "150px" }}>Bill of Lading</td>
                <td>{mutatedData?.blNumber}</td>
              </tr>
              <tr>
                <td>Reference</td>
                <td>{mutatedData.shipmentOrderNumber}</td>
              </tr>
            </table>
          </div>
          <div className="bl-title">
            <h1>Bill of Lading</h1>
            <p>
              RECEIVED by the carier from the shipper in apparent good oders and
              condition unless otherwise indicated herein ,the goods or the
              container(s) or package(s) said to contain the cargo herein
              mentioned, to be carried subject to all the terms and conditions
              provides for on the face and back of this Bill of Lading by the
              vessel named herein or any subsitute at Carrier's option and/or
              other means of transport, from the place or receipt or the port of
              loading to the port of dischange or the place of delivery shown
              herein and there to be delivered unto order or assigns If required
              by carrier this Bill of Lading duly endorsed must be surrendered
              in exchange for the goods or delivery order. In accepting this
              Bill of Lading , the Merchant agrees to be bound by all the
              stipulations exceptions,terms and conditions on the face and back
              hereof whether, typed,stamped or printed as fully as it signed by
              merchant , any local custom or privilege to the contrary not with
              standing the carriage of the goods are superseded by this Bill of
              Lading.
            </p>
          </div>
        </div>
      </div>
      <div className="content-primary">
        <div className="port-information">
          <div>
            <h4>Place of Receipt</h4>
            <p>
              {mutatedData?.portDischarge?.city
                ? mutatedData?.portDischarge?.city?.name
                : ""}
              ,{" "}
              {mutatedData?.portDischarge?.city?.country
                ? mutatedData?.portDischarge?.city?.country?.name
                : ""}
            </p>
          </div>
          <div>
            <h4>Place of Receipt</h4>
            <p>
              {mutatedData?.delivery ? mutatedData?.delivery?.name : ""},{" "}
              {mutatedData?.delivery?.country
                ? mutatedData?.delivery?.country?.name
                : ""}
            </p>
          </div>
          <div>
            <h4></h4>
            <p>{mutatedData?.printSetting}</p>
          </div>
        </div>
        <table
          border={1}
          cellPadding={5}
          cellSpacing={0}
          className="table-description"
        >
          <tr>
            <th style={{ borderRight: "1px solid black" }}>Marks and Number</th>
            <th style={{ borderRight: "1px solid black" }}>
              Number and Type of Package
            </th>
            <th style={{ borderRight: "1px solid black" }}>
              Description of Goods
            </th>
            <th style={{ borderRight: "1px solid black" }}>Gross Weight KGS</th>
            <th>Measurement M3</th>
          </tr>
          {mutatedData.shipmentDescriptionDetail &&
          mutatedData.shipmentDescriptionDetail?.length > 0 ? (
            mutatedData.shipmentDescriptionDetail?.map((item: any) => {
              return (
                <tr
                  style={{
                    borderTop: "1px solid black",
                    borderBottom: "1px solid black",
                  }}
                >
                  <td style={{ borderRight: "1px solid black" }}>
                    {item.markNumber}
                  </td>
                  <td style={{ borderRight: "1px solid black" }}>
                    {item.typePackage}
                  </td>
                  <td style={{ borderRight: "1px solid black" }}>
                    {item.descriptionGoods}
                  </td>
                  <td style={{ borderRight: "1px solid black" }}>
                    {item.grossWeight}
                  </td>
                  <td>{item.measurement}</td>
                </tr>
              );
            })
          ) : (
            <tr
              style={{
                borderTop: "1px solid black",
                borderBottom: "1px solid black",
              }}
            >
              <td
                colSpan={7}
                style={{
                  textAlign: "center",
                }}
              >
                No Data
              </td>
            </tr>
          )}
        </table>
        <div className="container-info">
          <div className="container-info-title">
            <h4>Total Number of Container or Packages (in Words)</h4>
          </div>
          <div className="container-info-body">
            <p>{mutatedData?.totalNumberContainer}</p>
          </div>
        </div>
        <div className="footer">
          <div className="footer-left-panel">
            <div className="destination-info">
              <div className="destination-detail">
                <h4>Loaded in or Part of Container</h4>
                <p>
                  {mutatedData.shipmentContainerDetail &&
                  mutatedData.shipmentContainerDetail?.length > 0
                    ? mutatedData.shipmentContainerDetail[0].containerNumber
                    : ""}
                </p>
              </div>
              <div className="service-type">
                <h4>Type of Service</h4>
                <p>{mutatedData?.typeOfService}</p>
              </div>
            </div>
            <div className="freight-info">
              <h4>Freight and Charges :</h4>
              <p>{mutatedData?.freightStatusOBL}</p>
            </div>
            <div className="freight-detail">
              <div className="freight-amount">
                <h4>Freight Amount</h4>
                <p>{mutatedData?.freightAmount}</p>
              </div>
              <div className="freight-payable">
                <h4>Freight Payable at</h4>
                <p>{mutatedData?.freightPayable}</p>
              </div>
            </div>
            <div className="delivery-agent">
              <h4>Delivery Agent</h4>
              <p>
                {mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                  ?.agent
                  ? mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                      ?.agent?.name
                  : ""}
              </p>
              <p>
                {
                  mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                    ?.agent?.contactAddress?.[0].address
                }
              </p>
            </div>
          </div>
          <div className="footer-right-panel">
            <div className="message">
              <p>
                In witness of the contract here in contained the above of
                originals have been issued one of which being accomplished the
                other (s) to be void. For the carrier
              </p>
            </div>
            <div className="issue-info">
              <h4>Place and Date of Issue</h4>
              <p>
                JAKARTA -{" "}
                {format(mutatedData?.issueDate || new Date(), "MMMM dd, yyyy")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
