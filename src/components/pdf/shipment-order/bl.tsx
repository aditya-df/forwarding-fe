"use client";
import { useParams } from "next/navigation";
// import "./style.css";
// import "./blStyle.css";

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
          selectedShipmentOrder?.portDischarge ??
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portDischarge,
        portDischargeId:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portDischarge?.id,
        portLoading:
          selectedShipmentOrder?.portLoading ??
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portLoading,
        portLoadingId:
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.portLoading?.id,

        receipt:
          selectedShipmentOrder?.receipt ??
          selectedShipmentOrder?.bookingConfirmation?.bookingConfirmationDetail
            ?.receipt,
        delivery:
          selectedShipmentOrder?.delivery ??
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
    <div
      id="bl-print"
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
          grid-template-columns: 1fr 1fr 1fr 1fr;
          grid-gap: 10px;
        }
        .content-primary {
          margin-top: 10px;
        }
        .port-information {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
        }
        .table-description {
          margin-top: 10px;

          width: 100%;
        }
        .container-info-title {
        }
        .container-info-body {
          grid-column: span 3;
        }
        .footer {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .footer-left-panel {
        }
        .destination-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .destination-detail {
        }
        .service-type {
          margin-left: 10px;
        }
        .freight-info {
          grid-column: span 1;
        }
        .freight-detail {
          grid-template-columns: 1fr 1fr;
          display: grid;
        }
        .freight-amount {
        }
        .freight-payable {
          margin-left: 10px;
        }
        .delivery-agent {
          grid-column: span 1;
        }
        .footer-right-panel {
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

          flex-grow: 1;
        }
        .issue-info {
          padding-left: 10px;
          padding-bottom: 13px;
        }
      `}</style>
      <div className="content-header">
        <div>
          <div className="shipment-content h-[95px] overflow-hidden">
            <h4 style={{ color: "white" }}>-</h4>
            <p>
              {mutatedData?.bookingConfirmation?.shipper
                ? mutatedData?.bookingConfirmation?.shipper?.name
                : ""}
            </p>
            <p>{mutatedData?.bookingConfirmation?.shipperAddress}</p>
          </div>
          <div className="consignee-content h-[95px] overflow-hidden">
            <h4 style={{ color: "white" }}>-</h4>
            <p>{mutatedData?.bookingConfirmation?.consignee?.name}</p>
            <p className="break-words">
              {mutatedData?.bookingConfirmation?.consigneeAddress}
            </p>
          </div>
          <div className="nparty-content h-[95px] overflow-hidden">
            <h4 style={{ color: "white" }}>-</h4>
            <p>{mutatedData?.bookingConfirmation?.bookingParty?.name}</p>
            <p className="break-words">
              {mutatedData?.bookingConfirmation?.bookingPartyAddress}
            </p>
          </div>
          <div className="vessel-info">
            <h4 style={{ color: "white", margin: 0 }}>-</h4>
            <p>
              {feederVessel?.vessel?.vesselName} {feederVessel?.voyage}
            </p>
          </div>
          <div className="source-info">
            <div className="source-detail">
              <div>
                <h4 style={{ color: "white", margin: 0 }}>-</h4>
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
                <h4 style={{ color: "white", margin: 0 }}>-</h4>
                <p>
                  {mutatedData?.receipt ? mutatedData?.receipt?.name : ""},{" "}
                  {mutatedData?.receipt?.country
                    ? mutatedData?.receipt?.country?.name
                    : ""}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="bl-information">
            <table cellSpacing={0}>
              <tr>
                <td style={{ width: "160px", color: "white" }}>
                  Bill of Lading
                </td>
                <td>{mutatedData?.blNumber}</td>
              </tr>
              <tr>
                <td style={{ color: "white" }}>Reference</td>
                <td>{mutatedData.shipmentOrderNumber}</td>
              </tr>
            </table>
          </div>
          <div className="bl-title"></div>
        </div>
      </div>
      <div className="content-primary">
        <div className="port-information">
          <div>
            <h4 style={{ color: "white", margin: 0 }}>-</h4>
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
            <h4 style={{ color: "white", margin: 0 }}>-</h4>
            <p>
              {mutatedData?.delivery ? mutatedData?.delivery?.name : ""},{" "}
              {mutatedData?.delivery?.country
                ? mutatedData?.delivery?.country?.name
                : ""}
            </p>
          </div>
          <div />
          <div>
            <h4 style={{ color: "white", margin: 0 }}>-</h4>
            <p>{mutatedData?.printSetting}</p>
          </div>
        </div>
        <div className="h-64">
          <table cellPadding={5} cellSpacing={0} className="table-description">
            <tr>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
            </tr>
            {mutatedData.shipmentDescriptionDetail &&
            mutatedData.shipmentDescriptionDetail?.length > 0 ? (
              mutatedData.shipmentDescriptionDetail?.map((item: any) => {
                return (
                  <tr>
                    <td style={{ width: "15%" }}>{item.markNumber}</td>
                    <td style={{ width: "15%" }}>{item.typePackage}</td>
                    <td style={{ textAlign: "center" }}>
                      {item.descriptionGoods}
                    </td>
                    <td style={{ width: "15%" }}>{item.grossWeight}</td>
                    <td style={{ width: "15%" }}>{item.measurement}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    textAlign: "center",
                  }}
                >
                  No Data
                </td>
              </tr>
            )}
          </table>
        </div>
        <div className="container-info">
          <div className="container-info-title">
            <h4 style={{ color: "white", margin: 0 }}>-</h4>
          </div>
          <div className="container-info-body">
            <p>{mutatedData?.totalNumberContainer}</p>
          </div>
        </div>
        <div className="footer">
          <div className="footer-left-panel">
            <div className="destination-info">
              <div className="destination-detail">
                <h4 style={{ color: "white", margin: 0 }}>-</h4>
                <p>
                  {mutatedData.shipmentContainerDetail &&
                  mutatedData.shipmentContainerDetail?.length > 0
                    ? `${mutatedData.shipmentContainerDetail[0].containerNumber} ${mutatedData.shipmentContainerDetail[0].sealNumber}`
                    : ""}
                </p>
              </div>
              <div className="service-type">
                <h4 style={{ color: "white", margin: 0 }}>-</h4>
                <p>{mutatedData?.typeOfService}</p>
              </div>
            </div>
            <div className="freight-info h-32">
              <h4 style={{ color: "white", margin: 0 }}>-</h4>
              <p>{mutatedData?.freightStatusOBL}</p>
            </div>
            <div className="freight-detail">
              <div className="freight-amount">
                <h4 style={{ color: "white", margin: 0 }}>-</h4>
                <p>{mutatedData?.freightAmount}</p>
              </div>
              <div className="freight-payable">
                <h4 style={{ color: "white", margin: 0 }}>-</h4>
                <p>{mutatedData?.freightPayable}</p>
              </div>
            </div>
            <div className="delivery-agent h-[95px] overflow-hidden">
              <h4 style={{ color: "white", margin: 0 }}>-</h4>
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
              <h4 style={{ color: "white" }}>-</h4>
            </div>
            <div className="issue-info">
              <p style={{ color: "white" }}>
                In witness of the contract here in contained the above of
                originals have been issued one of which being accomplished the
                other (s) to be void. For the carrier
              </p>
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
