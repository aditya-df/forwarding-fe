"use client";
import { useParams } from "next/navigation";
import "./style.css";
import "./siStyle.css";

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
      <div className="container">
        <div className="header">
          <div className="company-info">
            <div className="section">
              <h3>Shipper</h3>
              <p>{mutatedData?.bookingConfirmation?.shipper.name}</p>
              <p className="break-words">
                {mutatedData?.bookingConfirmation?.shipperAddress}
              </p>
            </div>

            <div className="divider"></div>

            <div className="section">
              <h3>Consignee</h3>
              <p>{mutatedData?.bookingConfirmation?.consignee.name}</p>
              <p className="break-words">
                {mutatedData?.bookingConfirmation?.consigneeAddress}
              </p>
            </div>

            <div className="divider"></div>

            <div className="section">
              <h3>Notify Party</h3>
              <p>{mutatedData?.bookingConfirmation?.bookingParty.name}</p>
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
                    ?.agent.name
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

        <table>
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
              {mutatedData?.portDischarge?.city?.name},{" "}
              {mutatedData?.portDischarge?.city?.country?.name}
            </td>
            <td>
              {mutatedData?.delivery?.name},{" "}
              {mutatedData?.delivery?.country?.name}
            </td>
          </tr>
          <tr>
            <th>Feeder Vessel/Voy. No.</th>
            <th>E.T.D.</th>
            <th>Mother Vessel/Voy. No.</th>
          </tr>
          <tr>
            <td>{feederVessel}</td>
            <td>
              {
                mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                  ?.estimateTimeDelivery
              }
            </td>
            <td>{motherVessel}</td>
          </tr>
          <tr>
            <th>E.T.D.</th>
            <th colSpan={2}>E.T.A.</th>
          </tr>
          <tr>
            <td>
              {
                mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                  ?.estimateTimeDelivery
              }
            </td>
            <td colSpan={2}>
              {
                mutatedData?.bookingConfirmation?.bookingConfirmationDetail
                  ?.estimateTimeArrival
              }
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
