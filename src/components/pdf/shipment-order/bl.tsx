"use client";
import { useParams } from "next/navigation";
import "./style.css";
import "./blStyle.css";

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
    )?.vessel.vesselName;
  }, [selectedShipmentOrder]);
  const connectingVessel = useMemo(() => {
    return mutatedData?.shipmentVesselDetail?.find(
      (item: any) => item.vesselType === "Connecting"
    )?.vessel.vesselName;
  }, [selectedShipmentOrder]);
  const motherVessel = useMemo(() => {
    return mutatedData?.shipmentVesselDetail?.find(
      (item: any) => item.vesselType === "Mother"
    )?.vessel.vesselName;
  }, [selectedShipmentOrder]);
  return (
    <div className="customStyle body">
      <div className="content-header">
        <div>
          <div className="shipment-content">
            <h4>Shipper</h4>
            <p>{mutatedData?.bookingConfirmation?.shipper?.name}</p>
            <p>{mutatedData?.bookingConfirmation?.shipperAddress}</p>
          </div>
          <div className="consignee-content">
            <h4>Consignee</h4>
            <p>{mutatedData?.bookingConfirmation?.consignee?.name}</p>
            <p className="break-words">
              {mutatedData?.bookingConfirmation?.consigneeAddress}
            </p>
          </div>
          <div className="nparty-content">
            <h4>Notify Party</h4>
            <p>{mutatedData?.bookingConfirmation?.bookingParty.name}</p>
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
                  {mutatedData?.portLoading?.city?.name},{" "}
                  {mutatedData?.portLoading?.city?.country?.name}
                </p>
              </div>
              <div>
                <h4>Port of Discharge</h4>
                <p>
                  {mutatedData?.portDischarge?.city?.name},{" "}
                  {mutatedData?.portDischarge?.city?.country?.name}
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
              {mutatedData?.portDischarge?.city?.name},{" "}
              {mutatedData?.portDischarge?.city?.country?.name}
            </p>
          </div>
          <div>
            <h4>Place of Receipt</h4>
            <p>
              {mutatedData?.delivery?.name},{" "}
              {mutatedData?.delivery?.country?.name}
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
                  {mutatedData?.shipmentContainerDetail?.[0].containerNumber}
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
                {
                  mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                    ?.agent?.name
                }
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
