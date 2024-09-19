"use client";
import { useEffect, useMemo, useState } from "react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import TitleContainer from "@/components/layouts/TitledContainer";
import ModalSubHeader from "@/components/widget/modal/subHeader";

import { Data } from "@/stores/master/airlines/model";
import { Button } from "@/components/ui/button";
import {
  FaAngleLeft,
  FaAngleRight,
  FaAnglesLeft,
  FaAnglesRight,
} from "react-icons/fa6";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import ModalTable from "@/components/widget/modal/modalTable";
import { ColDef } from "ag-grid-community";
import { Checkbox } from "@/components/ui/checkbox";
import Table from "@/components/layouts/table";
import Modal from "@/components/widget/modal/modal";

import { useStore as useStorePaymentRequest } from "@/stores/transactions/payment-request/useStore";
import { Data as DataPaymentRequest } from "@/stores/transactions/payment-request/model";
import { PaymentRequestType } from "@/stores/transactions/payment-request/enum";

import { useStore as useStoreShipmentOrder } from "@/stores/transactions/shipment-order/useStore";
import { Data as DataShipmentOrder } from "@/stores/transactions/shipment-order/model";

import { useStore as useStoreContact } from "@/stores/master/contacts/useStore";
import { Data as DataContact } from "@/stores/master/contacts/model";

import { useStore as useStoreEPL } from "@/stores/transactions/estimate-profit-loss/useStore";

import { useStore as useStoreAccounts } from "@/stores/master/accounts/useStore";
import { Data as DataAccounts } from "@/stores/master/accounts/model";

import { useStore as useStoreUser } from "@/stores/master/users/useStore";
import { Data as DataUser } from "@/stores/master/users/model";

import useStoreData from "@/hooks/general/useStoreData";
import { NumericFormat } from "react-number-format";
import { IncomeCostItem } from "@/stores/transactions/estimate-profit-loss/model";
import { toast } from "@/components/ui/use-toast";
import { useParams, useRouter } from "next/navigation";
import { generateUUID } from "@/lib/utils";
import ModalConfirmation from "@/components/widget/modal/modalConfirmation";
import { Check, Folder, Undo } from "lucide-react";

export default function DetailShipmentOrder() {
  const params = useParams();
  const { id } = params;

  const [mutatedData, setMutatedData] = useState(new DataPaymentRequest());

  const totalPaymentUSD = useMemo(() => {
    if (mutatedData.incomeCostItem.length == 0) return 0;
    return mutatedData.incomeCostItem.reduce((acc, curr) => {
      return acc + parseInt(curr?.convertedUSD?.toString() ?? "0");
    }, 0);
  }, [mutatedData.incomeCostItem]);
  const totalPaymentIDR = useMemo(() => {
    if (mutatedData.incomeCostItem.length == 0) return 0;
    return mutatedData.incomeCostItem.reduce((acc, curr) => {
      return acc + parseInt(curr?.convertedIDR?.toString() ?? "0");
    }, 0);
  }, [mutatedData.incomeCostItem]);
  const isPaidUSD = useMemo(() => {
    if (mutatedData.incomeCostItem.length == 0) return false;
    return mutatedData.incomeCostItem
      .filter((item) => {
        return item?.kursType == "USD";
      })
      .every((item) => {
        return item.paidStatus?.toLowerCase() == "paid";
      });
  }, [mutatedData.incomeCostItem]);
  const isPaidIDR = useMemo(() => {
    if (mutatedData.incomeCostItem.length == 0) return false;
    return mutatedData.incomeCostItem
      .filter((item) => {
        return item?.kursType == "IDR";
      })
      .every((item) => {
        return item.paidStatus?.toLowerCase() == "paid";
      });
  }, [mutatedData.incomeCostItem]);
  const ppnIDR = useMemo(() => {
    if (mutatedData.incomeCostItem.length == 0) return 0;
    return mutatedData.incomeCostItem
      .filter((item) => {
        return item?.kursType === "IDR";
      })
      .reduce((acc, curr) => {
        let ppn = 0;
        if (curr?.isIncludeVAT10 && curr?.convertedIDR !== undefined) {
          ppn = (curr.convertedIDR * 10) / 100;
        } else if (curr?.isIncludeVAT11 && curr?.convertedIDR !== undefined) {
          ppn = (curr.convertedIDR * 11) / 100;
        } else if (curr?.isIncludeVAT1 && curr?.convertedIDR !== undefined) {
          ppn = (curr.convertedIDR * 1) / 100;
        } else if (curr?.isIncludeVAT && curr?.convertedIDR !== undefined) {
          ppn = (curr.convertedIDR * 1.1) / 100;
        }

        return acc + ppn;
      }, 0);
  }, [mutatedData.incomeCostItem]);
  const ppnUSD = useMemo(() => {
    if (mutatedData.incomeCostItem.length == 0) return 0;
    return mutatedData.incomeCostItem
      .filter((item) => {
        return item?.kursType === "USD";
      })
      .reduce((acc, curr) => {
        let ppn = 0;
        if (curr?.isIncludeVAT10 && curr?.convertedUSD !== undefined) {
          ppn = (curr.convertedUSD * 10) / 100;
        } else if (curr?.isIncludeVAT11 && curr?.convertedUSD !== undefined) {
          ppn = (curr.convertedUSD * 11) / 100;
        } else if (curr?.isIncludeVAT1 && curr?.convertedUSD !== undefined) {
          ppn = (curr.convertedUSD * 1) / 100;
        } else if (curr?.isIncludeVAT && curr?.convertedUSD !== undefined) {
          ppn = (curr.convertedUSD * 1.1) / 100;
        }

        return acc + ppn;
      }, 0);
  }, [mutatedData.incomeCostItem]);

  const find = () => {
    console.log({
      ...mutatedData,
      totalPaymentIDR,
      totalPaymentUSD,
      isPaidUSD,
      isPaidIDR,
      ppnIDR,
      ppnUSD,
      shipmentOrderId: mutatedData.shipmentOrder?.id,
      principleId:
        mutatedData.shipmentOrder?.bookingConfirmation?.principle?.id,
    });
  };

  const { data: paymentRequestData, pagination: paymentRequestPagination } =
    useStoreData(useStorePaymentRequest());

  const router = useRouter();
  const close = () => {
    router.push(`/transactions/payment-request`);
  };
  const handleSaveModal = async () => {
    let title;
    let data = {
      ...mutatedData,
      costToCost: Boolean(mutatedData.costToCost),
      totalPaymentIDR,
      totalPaymentUSD,
      isPaidUSD,
      isPaidIDR,
      ppnIDR,
      ppnUSD,
      shipmentOrderId: parseInt(
        mutatedData.shipmentOrder?.id?.toString() || ""
      ),
      principleId: parseInt(
        mutatedData.shipmentOrder?.bookingConfirmation?.principle?.id?.toString() ||
          ""
      ),
    };

    if (typeof id === "string" && id != "new") {
      await paymentRequestPagination.update({ ...data, id });
      title = "Updated Successfully";
    } else {
      await paymentRequestPagination.create(data);
      title = "Created Successfully";
    }

    if (!paymentRequestPagination.error) {
      toast({
        title,
        description:
          "Your payment request has been" + title.split(" ")[0].toLowerCase(),
      });
      close();
    }
  };
  useEffect(() => {
    async function fetchData(id: any) {
      const response = await paymentRequestPagination.getDetail(id);
      setMutatedData(response);
    }
    if (typeof id === "string" && id != "new") {
      fetchData(id);
    }
  }, [id]);
  const [beingPaymentModal, setbeingPaymentModal] = useState(false);

  const shipmentColumn: ColDef[] = [
    {
      field: "shipmentOrderNumber",
      headerName: "Shipment Order",
      cellStyle: { textAlign: "center" },
    },
    { field: "bookingConfirmation.principle.name", headerName: "Principle" },
    {
      field:
        "bookingConfirmation.bookingConfirmationDetail.estimateTimeDelivery",
      headerName: "ETD / ETA",
    },
    { field: "bookingConfirmation.shipper.name", headerName: "Shipper" },
    {
      field: "bookingConfirmation.bookingConfirmationDetail.agent.name",
      headerName: "Agent",
    },
  ];
  const [customerColumn, setCustomerColumn] = useState<ColDef[]>([
    { field: "id", headerName: "Code", cellStyle: { textAlign: "center" } },
    { field: "name", headerName: "Name", cellStyle: { textAlign: "center" } },
  ]);

  const [beingPaymentColumn, setBeingPaymentColumn] = useState<ColDef[]>([
    {
      field: "id",
      headerName: "Code",
      cellStyle: { textAlign: "center" },
      valueFormatter: (p) =>
        !isNaN(p.value as number) ? p.value.toString() : "",
    },
    {
      field: "paidStatus",
      headerName: "Paid",
      cellStyle: { textAlign: "center" },
    },
    { field: "description", headerName: "Description" },
    { field: "convertedUSD", headerName: "Amount USD" },
    { field: "convertedIDR", headerName: "Amount IDR" },
    { field: "costToCost", headerName: "CTC" },
    { field: "isIncludeVAT", headerName: "PPN %" },
    { field: "", headerName: "Faktur No." },
    { field: "", headerName: "NoPol Truck" },
    { field: "", headerName: "Driver" },
  ]);

  const {
    data: shipmentOrderData,
    pagination: shipmentOrderPagination,
    setCustomPagination: shipmentOrderSetCustomPagination,
    customPagination: shipmentOrderCustomPagination,
  } = useStoreData(useStoreShipmentOrder());
  const [openAgentModal, setOpenAgentModal] = useState(false);
  const selectShipmentOrder = async (data: DataShipmentOrder) => {
    setMutatedData({
      ...mutatedData,
      shipmentOrder: data,
    });
    setOpenAgentModal(false);
  };

  const eplStore = useStoreEPL();
  const [data, setData] = useState<any>(null);
  const {
    data: contactsData,
    pagination: contactsPagination,
    setCustomPagination: contactsSetCustomPagination,
    customPagination: contactsCustomPagination,
  } = useStoreData(useStoreContact());
  const [customerModal, setcustomerModal] = useState(false);
  const setCustomerSelected = async (customer: DataContact) => {
    if (customer && customer.id !== undefined) {
      setcustomerModal(false);
      const filteredData = await eplStore.getFilterBy({
        customerId: parseInt(customer.id),
        customerType: mutatedData.paymentTo,
        transactionType: "COST",
        shipmentOrderId: parseInt(mutatedData.shipmentOrder?.id || ""),
      });
      setData(filteredData);
      setMutatedData({
        ...mutatedData,
        customer: customer,
        customerId: parseInt(customer.id),
        incomeCostItem: filteredData.incomeCost,
      });
    }
  };

  const [selectedIncomeCost, setSelectedIncomeCostItem] =
    useState<IncomeCostItem>(IncomeCostItem.getInstance());
  const handleSaveIncomeCost = () => {
    setMutatedData((prevData) => {
      const newData = {
        ...selectedIncomeCost,
        transactionType: "COST",
        id: selectedIncomeCost?.id ?? generateUUID(),
      };

      newData.customerId =
        mutatedData?.customerId?.toString() || mutatedData?.customer?.id;
      newData.customerType = mutatedData?.paymentTo;
      if (newData.kursType === "USD") {
        newData.convertedUSD = newData.totalAmount;
        newData.convertedIDR = 0;
      } else {
        newData.convertedUSD = 0;
        newData.convertedIDR = newData.totalAmount;
      }

      const updatedIncomeCostItem = prevData.incomeCostItem.map((item) => {
        if (item.id === newData.id) {
          return newData;
        }
        return item;
      });

      if (!updatedIncomeCostItem.some((item) => item.id === newData.id)) {
        updatedIncomeCostItem.push(newData);
      }

      return {
        ...prevData,
        incomeCostItem: updatedIncomeCostItem,
      };
    });
    setbeingPaymentModal(false);
    setSelectedIncomeCostItem({
      ...IncomeCostItem.getInstance(),
    });
  };

  useEffect(() => {
    console.log(selectedIncomeCost);
  }, [selectedIncomeCost]);

  const {
    data: accountsData,
    pagination: accountsPagination,
    customPagination: accountsCustomPagination,
    setCustomPagination: accountsSetCustomPagination,
  } = useStoreData(useStoreAccounts());
  const [accountModal, setaccountModal] = useState(false);
  const [accountColumn, setaccountColumn] = useState<ColDef[]>([
    { field: "code", headerName: "Code", cellStyle: { textAlign: "center" } },
    { field: "accountName", headerName: "Name" },
    // { field: "airlineCode", headerName: "Crr" },
    // { field: "airlineName", headerName: "Payment" },
    // { field: "airlineName", headerName: "Type" },
    // { field: "airlineName", headerName: "Ctc" },
    // { field: "airlineName", headerName: "CT" },
  ]);
  const setAccountSelected = (account: DataAccounts) => {
    if (account && account.id !== undefined) {
      setaccountModal(false);
      setSelectedIncomeCostItem({
        ...selectedIncomeCost,
        account,
        accountId: account.id,
      });
    }
  };

  // useEffect(() => {
  //   if (selectedIncomeCost?.quantity && selectedIncomeCost?.perUnitCost) {
  //     setSelectedIncomeCostItem({
  //       ...selectedIncomeCost,
  //       totalAmount:
  //         selectedIncomeCost?.quantity * selectedIncomeCost?.perUnitCost,
  //     });
  //   } else {
  //     setSelectedIncomeCostItem({ ...selectedIncomeCost, totalAmount: 0 });
  //   }
  // }, [selectedIncomeCost.quantity, selectedIncomeCost.perUnitCost]);

  const {
    data: usersData,
    pagination: usersPagination,
    customPagination: usersCustomPagination,
    setCustomPagination: usersSetCustomPagination,
  } = useStoreData(useStoreUser());
  const [personalModal, setpersonalModal] = useState(false);
  const setMarketingSelected = (marketing: DataUser) => {
    if (marketing && marketing.id !== undefined) {
      setpersonalModal(false);
      setMutatedData({
        ...mutatedData,
        personal: marketing,
        personalId: parseInt(marketing.id),
      });
    }
  };

  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };
  const handleDelete = async () => {
    if (selectedIncomeCost?.id) {
      const items = mutatedData.incomeCostItem.filter(
        (existingItem: any) => existingItem.id !== selectedIncomeCost.id
      );
      setMutatedData({
        ...mutatedData,
        incomeCostItem: items,
      });
      setSelectedIncomeCostItem({
        ...IncomeCostItem.getInstance(),
      });
      closeModal();
    }
  };
  const isCreatedAtDifferentMonth = () => {
    const createdAt = new Date(mutatedData.shipmentOrder?.createdAt || "");
    const today = new Date();

    return (
      createdAt.getMonth() !== today.getMonth() ||
      createdAt.getFullYear() !== today.getFullYear()
    );
  };

  return (
    <div className="p-4">
      <TitleContainer
        title={`Payment Request - ${
          mutatedData?.shipmentOrder?.bookingConfirmation?.job?.jobName ?? ""
        }`}
      >
        <div className="flex gap-x-2 pb-1 border-b w-full justify-between">
          <div>
            <ModalSubHeader
              save={handleSaveModal}
              close={close}
              buttons={[
                {
                  key: "approveOpMgr",
                  icon: Check,
                  label: "Approve Op Mgr",
                  action: find,
                  position: 6,
                },
                {
                  key: "unapprovalByOpMgr",
                  icon: Undo,
                  label: "Un-Approval Op Mgr",
                  action: find,
                  position: 7,
                },
                {
                  key: "approveGeneralMgr",
                  icon: Check,
                  label: "Approve General Mgr",
                  action: find,
                  position: 8,
                },
                {
                  key: "unapprovalByGeneralMgr",
                  icon: Undo,
                  label: "Un-Approval General Mgr",
                  action: find,
                  position: 9,
                },
              ]}
            />
          </div>

          <div className="flex gap-x-2 items-center">
            <Button
              onClick={close}
              variant={"ghost"}
              size={"sm"}
              className="hover:bg-gray-200"
            >
              <FaAnglesLeft className="mr-2 h-4 w-4" />
              First
            </Button>
            <Button
              onClick={close}
              variant={"ghost"}
              size={"sm"}
              className="hover:bg-gray-200"
            >
              <FaAngleLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <Input id="int-name" className="w-12 text-xs h-6" />
            <Button
              onClick={close}
              variant={"ghost"}
              size={"sm"}
              className="hover:bg-gray-200"
            >
              <FaAngleRight className="mr-2 h-4 w-4" />
              Next
            </Button>
            <Button
              onClick={close}
              variant={"ghost"}
              size={"sm"}
              className="hover:bg-gray-200"
            >
              <FaAnglesRight className="mr-2 h-4 w-4" />
              Last
            </Button>
          </div>
        </div>

        <div className="grid gap-y-2 w-10/12">
          <div className="grid grid-cols-2 gap-x-4">
            <div className="grid row-span-3">
              <div className="grid grid-cols-4 gap-x-2 items-center">
                <Label className="text-rose-600" mandatory>
                  Payment Form
                </Label>
                <RadioGroup
                  className="col-span-3 flex justify-between"
                  value={mutatedData.paymentRequestType}
                  onValueChange={(e) =>
                    setMutatedData({
                      ...mutatedData,
                      paymentRequestType: e,
                    })
                  }
                >
                  {Object.entries(PaymentRequestType).map(([key, label]) => (
                    <div key={key} className="flex items-center space-x-0.5">
                      <RadioGroupItem
                        value={label}
                        id={key}
                        disabled={
                          key === "PAYMENTREQUEST" &&
                          isCreatedAtDifferentMonth()
                        }
                      />
                      <Label
                        htmlFor={key}
                        className={
                          key === "PAYMENTREQUEST" &&
                          isCreatedAtDifferentMonth()
                            ? "text-gray-400"
                            : ""
                        }
                      >
                        {label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
              <div className="grid grid-cols-4 gap-x-2 items-center">
                <Label mandatory>Type</Label>
                <RadioGroup
                  className="col-span-3 flex justify-between"
                  value={mutatedData.costToCost?.toString()}
                  onValueChange={(e) =>
                    setMutatedData({
                      ...mutatedData,
                      costToCost: e,
                    })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="false" id="false" />
                    <Label htmlFor="false">Non - Cost To Cost</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="true" id="true" />
                    <Label htmlFor="true">Cost To Cost</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="grid grid-cols-4 gap-x-2 items-center">
                <Label>Pay. Request No</Label>
                <Input
                  disabled
                  className="col-span-3"
                  value={mutatedData.referenceNumber}
                />
              </div>
              <div className="grid grid-cols-4 gap-x-2 items-center">
                <Label>Reference</Label>
                <Input disabled className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 gap-2 items-center">
                <Label htmlFor="booking-confirmation-no">Printing</Label>
                <div className="flex items-center space-x-2 col-span-3">
                  <Input />
                  <Input />
                </div>
              </div>
            </div>

            <div className="grid gap-y-2">
              <section className="grid grid-cols-2 gap-x-2">
                <div className="grid gap-y-2 row-span-2">
                  <div className="grid grid-cols-4 gap-2">
                    <Label htmlFor="booking-confirmation-no">
                      Shipment Order
                    </Label>
                    <div className="flex items-center space-x-2 col-span-3">
                      <Input
                        disabled
                        value={mutatedData.shipmentOrder?.shipmentOrderNumber}
                      />

                      <ModalTable
                        title="List Shipment Order"
                        trigger={":"}
                        contentClassName="min-w-[50vw]"
                        open={openAgentModal}
                        columnDefs={shipmentColumn}
                        loading={false}
                        dataOnly
                        onOpenChange={(open) => {
                          shipmentOrderSetCustomPagination({
                            estimateType: "Estimate",
                          });
                          shipmentOrderPagination.getList({
                            limit: 10,
                            page: 1,
                            estimateType: "Estimate",
                          });
                          setOpenAgentModal(open);
                        }}
                        rowData={shipmentOrderData}
                        setRowSelection={selectShipmentOrder}
                        limit={shipmentOrderPagination.limit}
                        setLimit={shipmentOrderPagination.setLimit}
                        currentPage={shipmentOrderPagination.currentPage}
                        totalData={shipmentOrderPagination.totalData}
                        totalPages={shipmentOrderPagination.totalPages}
                        setPage={shipmentOrderPagination.setPage}
                        addCustomPagination={(data) => {
                          shipmentOrderSetCustomPagination({
                            ...shipmentOrderCustomPagination,
                            ...data,
                          });
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <Label htmlFor="booking-confirmation-no">ETD</Label>
                    <div className="flex items-center space-x-2 col-span-3">
                      <Input
                        disabled
                        value={
                          mutatedData.shipmentOrder?.bookingConfirmation
                            ?.bookingConfirmationDetail?.estimateTimeDelivery
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-y-2 row-span-2">
                  <div className="grid grid-cols-4 gap-2">
                    <Label htmlFor="booking-confirmation-no">
                      Principle By
                    </Label>
                    <div className="flex items-center space-x-2 col-span-3">
                      <Input
                        disabled
                        value={
                          mutatedData.shipmentOrder?.bookingConfirmation
                            ?.principle?.name
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    <Label htmlFor="booking-confirmation-no">ETA</Label>
                    <div className="flex items-center space-x-2 col-span-3">
                      <Input
                        disabled
                        value={
                          mutatedData.shipmentOrder?.bookingConfirmation
                            ?.bookingConfirmationDetail?.estimateTimeArrival
                        }
                      />
                    </div>
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-3 gap-x-4">
                <div className="col-span-2">
                  <TitleContainer
                    title="Payment To"
                    className="h-full"
                    mandatory
                  >
                    <RadioGroup
                      className="flex justify-between"
                      value={mutatedData.paymentTo}
                      onValueChange={(e) =>
                        setMutatedData({
                          ...mutatedData,
                          paymentTo: e,
                        })
                      }
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="SSLine" id="ssline" />
                        <Label htmlFor="ssline">SSLine</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="EMKL" id="emkl" />
                        <Label htmlFor="emkl">EMKL</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Discount" id="discount" />
                        <Label htmlFor="discount">Discount</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Depo" id="depo" />
                        <Label htmlFor="depo">Depo</Label>
                      </div>
                    </RadioGroup>
                  </TitleContainer>
                </div>

                <div className="border rounded">
                  <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                    Selling - Buying Rate (USD)
                  </h1>
                  <div className="p-2 grid gap-2">
                    <Label
                      htmlFor="initial-company"
                      className="whitespace-nowrap"
                    >
                      Buying Rate<span className="text-red-500">*</span>
                    </Label>
                    <NumericFormat
                      value={mutatedData.buyingRate}
                      customInput={Input}
                      className="w-full"
                      thousandSeparator
                      onValueChange={(values: any, sourceInfo) => {
                        let kursRate = mutatedData.kursRate;
                        if (mutatedData.sellingRate) {
                          kursRate = values.value;
                          mutatedData.sellingRate / 2;
                        }

                        setMutatedData({
                          ...mutatedData,
                          buyingRate: values.value,
                          kursRate,
                        });
                      }}
                    />
                    <Label
                      htmlFor="initial-company"
                      className="whitespace-nowrap"
                    >
                      Selling Rate<span className="text-red-500">*</span>
                    </Label>
                    <NumericFormat
                      value={mutatedData.sellingRate}
                      customInput={Input}
                      className="w-full"
                      thousandSeparator
                      onValueChange={(values: any, sourceInfo) => {
                        let kursRate = mutatedData.kursRate;
                        if (mutatedData.buyingRate) {
                          kursRate = values.value + mutatedData.buyingRate / 2;
                        }

                        setMutatedData({
                          ...mutatedData,
                          sellingRate: values.value,
                          kursRate,
                        });
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-y-2">
                <div className="grid grid-cols-4 gap-4 items-center">
                  <Label
                    mandatory
                    htmlFor="name"
                    className="text-sm font-medium"
                  >
                    Vendor
                  </Label>
                  <div className="flex col-span-3 items-center gap-x-2">
                    <Input
                      disabled
                      className="w-20"
                      value={mutatedData.customer?.id}
                    />
                    <ModalTable
                      title="List Customer"
                      loading={false}
                      trigger={":"}
                      open={customerModal}
                      onOpenChange={(open) => {
                        const searchByContactType =
                          mutatedData.paymentTo === "Discount"
                            ? ""
                            : mutatedData.paymentTo;
                        contactsSetCustomPagination({
                          searchByContactType,
                        });
                        setcustomerModal(open);
                      }}
                      columnDefs={customerColumn}
                      rowData={contactsData}
                      dataOnly
                      setRowSelection={setCustomerSelected}
                      contentClassName="min-w-[50vw]"
                      limit={contactsPagination.limit}
                      setLimit={contactsPagination.setLimit}
                      currentPage={contactsPagination.currentPage}
                      totalData={contactsPagination.totalData}
                      totalPages={contactsPagination.totalPages}
                      setPage={contactsPagination.setPage}
                      addCustomPagination={(data) => {
                        contactsSetCustomPagination({
                          ...contactsCustomPagination,
                          ...data,
                        });
                      }}
                    />
                    <Input
                      disabled
                      className="flex-1"
                      value={mutatedData.customer?.name}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 items-center">
                  <Label
                    mandatory
                    htmlFor="name"
                    className="text-sm font-medium"
                  >
                    Marketing
                  </Label>
                  <div className="flex col-span-3 items-center gap-x-2">
                    <Input
                      disabled
                      className="w-20"
                      value={mutatedData.personal?.id}
                    />
                    <ModalTable
                      title="List Personal"
                      loading={false}
                      trigger={":"}
                      open={personalModal}
                      onOpenChange={(open) => {
                        usersPagination.getList({
                          limit: 10,
                          page: 1,
                          departmentName: "Marketing",
                        });
                        setpersonalModal(open);
                      }}
                      columnDefs={customerColumn}
                      rowData={usersData}
                      dataOnly
                      setRowSelection={setMarketingSelected}
                      contentClassName="min-w-[50vw]"
                      limit={usersPagination.limit}
                      setLimit={usersPagination.setLimit}
                      currentPage={usersPagination.currentPage}
                      totalData={usersPagination.totalData}
                      totalPages={usersPagination.totalPages}
                      setPage={usersPagination.setPage}
                      addCustomPagination={(data) => {
                        usersSetCustomPagination({
                          ...usersCustomPagination,
                          ...data,
                        });
                      }}
                    />
                    <Input
                      disabled
                      className="flex-1"
                      value={mutatedData.personal?.name}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <TitleContainer title="Being For Payment">
            <Table
              loading={false}
              columnDefs={beingPaymentColumn}
              rowData={mutatedData.incomeCostItem}
              setRowSelection={setSelectedIncomeCostItem}
              dataOnly
            />
            <div className="flex justify-between items-center">
              <div className="flex justify-center gap-x-4">
                <Button
                  size={"sm"}
                  onClick={() => setbeingPaymentModal(true)}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Add
                </Button>
                <Button
                  size={"sm"}
                  onClick={() => setbeingPaymentModal(true)}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Edit
                </Button>
                <Button
                  size={"sm"}
                  onClick={() => setModalType("delete")}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Delete
                </Button>
              </div>
            </div>
          </TitleContainer>

          <div className="grid grid-cols-8 gap-x-4">
            <TitleContainer title="Total USD">
              <RadioGroup
                className="flex justify-between"
                value={isPaidUSD.toString()}
                disabled
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="paidUsd" />
                  <Label htmlFor="paidUsd">Paid</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="unpaidUsd" />
                  <Label htmlFor="unpaidUsd">Not Paid</Label>
                </div>
              </RadioGroup>
            </TitleContainer>
            <TitleContainer title="Total IDR">
              <RadioGroup
                className="flex justify-between"
                value={isPaidIDR.toString()}
                disabled
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="paidIdr" />
                  <Label htmlFor="paidIdr">Paid</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="paidUsd" />
                  <Label htmlFor="paidUsd">Not Paid</Label>
                </div>
              </RadioGroup>
            </TitleContainer>
            <div className="col-span-2">
              <TitleContainer title="Total USD">
                <NumericFormat
                  disabled
                  value={totalPaymentUSD}
                  customInput={Input}
                  thousandSeparator
                  prefix="$ "
                />
              </TitleContainer>
            </div>

            <TitleContainer title="PPN USD">
              <NumericFormat
                disabled
                value={ppnUSD}
                customInput={Input}
                thousandSeparator
                prefix="$ "
              />
            </TitleContainer>
            <div className="col-span-2">
              <TitleContainer title="Total IDR">
                <NumericFormat
                  disabled
                  value={totalPaymentIDR}
                  customInput={Input}
                  thousandSeparator
                  prefix="Rp "
                />
              </TitleContainer>
            </div>
            <TitleContainer title="PPN IDR">
              <NumericFormat
                disabled
                value={ppnIDR}
                customInput={Input}
                thousandSeparator
                prefix="Rp "
              />
            </TitleContainer>
          </div>
        </div>

        <Modal
          title="Payment Request on Shipment Sea Export"
          open={beingPaymentModal}
          onOpenChange={setbeingPaymentModal}
          contentClassName="min-w-[1000px]"
          save={handleSaveIncomeCost}
          close={() => {
            setbeingPaymentModal(false);
          }}
        >
          <table>
            <tr>
              <td className="border p-2">
                <Label mandatory>Account</Label>
              </td>
              <td colSpan={3} className="border p-2">
                <div className="flex gap-x-8">
                  <div className="flex items-center space-x-2 col-span-3">
                    <Input disabled value={selectedIncomeCost?.account?.code} />
                    <ModalTable
                      title="List Account"
                      loading={false}
                      trigger={":"}
                      open={accountModal}
                      onOpenChange={setaccountModal}
                      columnDefs={accountColumn}
                      rowData={accountsData}
                      dataOnly
                      setRowSelection={setAccountSelected}
                      limit={accountsPagination.limit}
                      setLimit={accountsPagination.setLimit}
                      currentPage={accountsPagination.currentPage}
                      totalData={accountsPagination.totalData}
                      totalPages={accountsPagination.totalPages}
                      setPage={accountsPagination.setPage}
                      addCustomPagination={(data) => {
                        accountsSetCustomPagination({
                          ...accountsCustomPagination,
                          ...data,
                        });
                      }}
                    />
                  </div>

                  <RadioGroup
                    className="flex justify-between"
                    value={selectedIncomeCost?.paidStatus}
                    onValueChange={(e) =>
                      setSelectedIncomeCostItem({
                        ...selectedIncomeCost,
                        paidStatus: e,
                      })
                    }
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Paid" id="paid" />
                      <Label htmlFor="paid">Paid</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Not Paid" id="notPaid" />
                      <Label htmlFor="notPaid">Not Paid</Label>
                    </div>
                  </RadioGroup>
                </div>
              </td>
            </tr>
            <tr>
              <td className="border p-2">
                <Label mandatory>Account Name</Label>
              </td>
              <td colSpan={3} className="border p-2">
                <Input
                  disabled
                  value={selectedIncomeCost?.account?.accountName}
                />
              </td>
            </tr>
            <tr>
              <td className="border p-2">
                <Label mandatory>Description</Label>
              </td>
              <td colSpan={3} className="border p-2">
                <Textarea
                  value={selectedIncomeCost?.description}
                  onChange={(e) =>
                    setSelectedIncomeCostItem({
                      ...selectedIncomeCost,
                      description: e.target.value,
                    })
                  }
                />
              </td>
            </tr>
            <tr>
              <td className="border p-2"></td>
              <td colSpan={3} className="border p-2">
                <div className="flex gap-x-2 justify-between">
                  <RadioGroup
                    className="flex justify-between"
                    value={selectedIncomeCost?.kursType}
                    onValueChange={(e) =>
                      setSelectedIncomeCostItem({
                        ...selectedIncomeCost,
                        kursType: e,
                      })
                    }
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="USD" id="USD" />
                      <Label htmlFor="USD">USD</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="IDR" id="IDR" />
                      <Label htmlFor="IDR">IDR</Label>
                    </div>
                  </RadioGroup>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="trucking"
                      checked={selectedIncomeCost?.costTrucking}
                      onCheckedChange={(checked: boolean) => {
                        setSelectedIncomeCostItem({
                          ...selectedIncomeCost,
                          costTrucking: checked,
                        });
                      }}
                    />
                    <label
                      htmlFor="trucking"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Cost Trucking
                    </label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="costToCost"
                      checked={selectedIncomeCost?.costToCost}
                      onCheckedChange={(checked: boolean) => {
                        setSelectedIncomeCostItem({
                          ...selectedIncomeCost,
                          costToCost: checked,
                        });
                      }}
                    />
                    <label
                      htmlFor="costToCost"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Cost To Cost
                    </label>
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td className="border p-2">
                <Label mandatory>Quantity Unit</Label>
              </td>
              <td className="border p-2">
                <NumericFormat
                  value={selectedIncomeCost?.quantity}
                  customInput={Input}
                  thousandSeparator
                  onValueChange={(values: any, sourceInfo) => {
                    let totalAmount;
                    if (selectedIncomeCost?.perUnitCost) {
                      totalAmount =
                        values.value * selectedIncomeCost?.perUnitCost;
                    }
                    setSelectedIncomeCostItem({
                      ...selectedIncomeCost,
                      quantity: values.value,
                      totalAmount,
                    });
                  }}
                />
              </td>
              <td className="border p-2">Original Rate</td>
              <td className="border p-2">
                <NumericFormat
                  disabled
                  value={mutatedData.kursRate}
                  customInput={Input}
                  className="w-full"
                  thousandSeparator
                  prefix="Rp "
                />
              </td>
            </tr>
            <tr>
              <td className="border p-2">
                <Label mandatory>Per Unit Cost</Label>
              </td>
              <td className="border p-2">
                <NumericFormat
                  value={selectedIncomeCost?.perUnitCost}
                  customInput={Input}
                  thousandSeparator
                  onValueChange={(values: any, sourceInfo) => {
                    let totalAmount;
                    if (selectedIncomeCost?.quantity) {
                      totalAmount = selectedIncomeCost.quantity * values.value;
                    }
                    setSelectedIncomeCostItem({
                      ...selectedIncomeCost,
                      perUnitCost: values.value,
                      totalAmount,
                    });
                  }}
                  prefix={selectedIncomeCost?.kursType === "IDR" ? "Rp " : "$ "}
                />
              </td>
              <td className="border p-2">Original USD</td>
              <td className="border p-2">
                <NumericFormat
                  disabled
                  value={mutatedData.kursRate}
                  customInput={Input}
                  className="w-full"
                  thousandSeparator
                  prefix="Rp "
                />
              </td>
            </tr>
            <tr>
              <td className="border p-2">Amount</td>
              <td className="border p-2">
                <NumericFormat
                  value={selectedIncomeCost?.totalAmount}
                  customInput={Input}
                  thousandSeparator
                  disabled
                  prefix={selectedIncomeCost?.kursType === "IDR" ? "Rp " : "$ "}
                />
              </td>
              <td className="border p-2">Different Cost</td>
              <td className="border p-2">
                <Input disabled />
              </td>
            </tr>
            <tr>
              <td colSpan={2} className="border p-2">
                <div className="flex justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vat10"
                      checked={selectedIncomeCost?.isIncludeVAT10}
                      onCheckedChange={(checked: boolean) => {
                        setSelectedIncomeCostItem({
                          ...selectedIncomeCost,
                          isIncludeVAT10: checked,
                        });
                      }}
                    />
                    <label
                      htmlFor="vat10"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Include VAT 10%
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vat11"
                      checked={selectedIncomeCost?.isIncludeVAT11}
                      onCheckedChange={(checked: boolean) => {
                        setSelectedIncomeCostItem({
                          ...selectedIncomeCost,
                          isIncludeVAT11: checked,
                        });
                      }}
                    />
                    <label
                      htmlFor="vat11"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Include VAT - 11%
                    </label>
                  </div>
                </div>
              </td>
              <td className="border p-2">Faktur No.</td>
              <td className="border p-2">
                <Input disabled />
              </td>
            </tr>
            <tr>
              <td colSpan={2} className="border p-2">
                <div className="flex justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vat1"
                      checked={selectedIncomeCost?.isIncludeVAT1}
                      onCheckedChange={(checked: boolean) => {
                        setSelectedIncomeCostItem({
                          ...selectedIncomeCost,
                          isIncludeVAT1: checked,
                        });
                      }}
                    />
                    <label
                      htmlFor="vat1"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Include VAT 1%
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vat"
                      checked={selectedIncomeCost?.isIncludeVAT}
                      onCheckedChange={(checked: boolean) => {
                        setSelectedIncomeCostItem({
                          ...selectedIncomeCost,
                          isIncludeVAT: checked,
                        });
                      }}
                    />
                    <label
                      htmlFor="vat"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Include VAT - 1.1%
                    </label>
                  </div>
                </div>
              </td>
              <td className="border p-2">Faktur Date</td>
              <td className="border p-2">
                <Input disabled />
              </td>
            </tr>
          </table>
        </Modal>
        <ModalConfirmation
          open={modalType === "delete"}
          close={closeModal}
          save={handleDelete}
        />
      </TitleContainer>
    </div>
  );
}
