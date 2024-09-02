"use client";

import { useEffect, useMemo, useState } from "react";
import { ColDef } from "ag-grid-community";
import { format } from "date-fns"
import { NumericFormat } from 'react-number-format';

import { useStore } from "@/stores/transactions/booking-confirmation/useStore";
import { Data, PackageType, CustomerType, EstimatedProfitLossItem, KursType, TransactionType } from "@/stores/transactions/booking-confirmation/model";
import { useStore as useStoreJobs } from "@/stores/master/jobs/useStore";
import { Data as DataJob } from "@/stores/master/jobs/model";
import { useStore as useStorePrinciples } from "@/stores/master/principles/useStore";
import { Data as DataPrinciples } from "@/stores/master/principles/model";
import { useStore as useStoreUser } from '@/stores/master/users/useStore';
import { Data as DataUser } from "@/stores/master/users/model";
import { useStore as useStoreContact } from '@/stores/master/contacts/useStore';
import { Data as DataContact } from '@/stores/master/contacts/model';
import { useStore as useStoreCities } from '@/stores/master/cities/useStore';
import { Data as DataCity } from '@/stores/master/cities/model';
import { useStore as useStorePorts } from '@/stores/master/ports/useStore';
import { Data as DataPort } from '@/stores/master/ports/model';
import { useStore as useStoreAirports } from '@/stores/master/airports/useStore'
import { Data as DataAirport } from '@/stores/master/airports/model';
import { useStore as useStoreVessels } from "@/stores/master/vessels/useStore";
import { Data as DataVessel } from "@/stores/master/vessels/model";
import { useStore as useStoreAirlines } from '@/stores/master/airlines/useStore';
import { Data as DataAirline } from '@/stores/master/airlines/model';
import { useStore as useStoreAccounts } from '@/stores/master/accounts/useStore';
import { Data as DataAccounts } from '@/stores/master/accounts/model';

import { cn, dateFormat, formatCurrencyIDR, formatCurrencyUSD, formatNumber, generateUUID, putData, removeCommas } from "@/lib/utils";

import Table from "@/components/layouts/table";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarIcon, Cross2Icon, FilePlusIcon } from "@radix-ui/react-icons";
import { Textarea } from "@/components/ui/textarea";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { BsFillQuestionCircleFill } from "react-icons/bs";
import { FaRegCopy } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa6";
import { MdBlock } from "react-icons/md";
import { IoMdPrint } from "react-icons/io";

import ModalConfirmation from "@/components/widget/modal/modalConfirmation";
import ModalNotification from "@/components/widget/modal/modalNotification";
import ModalTable from "@/components/widget/modal/modalTable";
import SubHeader from "@/components/widget/modal/subHeader";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast"
import useStoreData from "@/hooks/general/useStoreData";

interface modal {
    open: boolean;
    save: (data: any) => void;
    close: () => void;
    data?: any;
}
function ModalCreate({ open, save, close, data }: modal) {
    const { data: jobsData } = useStoreData(useStoreJobs());
    const { data: principlesData } = useStoreData(useStorePrinciples());
    const { data: usersData, pagination: usersPagination } = useStoreData(useStoreUser());
    const { data: contactsData, pagination: contactsPagination, setCustomPagination } = useStoreData(useStoreContact());
    const { data: citiesData, pagination: citiesPagination } = useStoreData(useStoreCities());
    const { data: portsData, pagination: portsPagination } = useStoreData(useStorePorts());
    const { data: airportsData, pagination: airportsPagination } = useStoreData(useStoreAirports());
    const { data: vesselsData, pagination: vesselsPagination } = useStoreData(useStoreVessels());
    const { data: airlinesData, pagination: airlinesPagination } = useStoreData(useStoreAirlines());
    const { data: accountsData, pagination: accountsPagination } = useStoreData(useStoreAccounts());

    const [mutatedData, setMutatedData] = useState(new Data());

    useEffect(() => {
        setMutatedData({ ...data });
    }, [data]);

    const [cityColumn, setCityColumn] = useState<ColDef[]>([
        {
            field: "internationalCode",
            headerName: "Int. City",
            cellStyle: { textAlign: "center" },
        },
        { field: "name", headerName: "City Name" },
    ]);

    const [contactColumn, setContactColumn] = useState<ColDef[]>([
        {
            field: "id",
            headerName: "Code",
            cellStyle: { textAlign: "center" },
            valueFormatter: p => p.value.toString().padStart(6, '0'),
            maxWidth: 100
        },
        { field: "name", headerName: "Name" },
        { field: "contactAddress", headerName: "Address", valueFormatter: p => p.value?.[0].address },
    ]);

    const [customerModal, setCustomerModal] = useState(false);
    const setCustomerSelected = (customer: DataContact) => {
        if (customer && customer.id !== undefined) {
            setCustomerModal(false);
            setMutatedData({
                ...mutatedData,
                customer: customer,
                customerAddress: customer.contactAddress?.[0]?.address || '',
                customerPic: customer.picName || '',
                customerEmail: customer.picEmail || '',
                customerPhone: customer.picPhone || '',
            });
        }
    };

    const [bookingPartyModal, setBookingPartyModal] = useState(false);
    const setbookingPartySelected = (bookingParty: DataContact) => {
        if (bookingParty && bookingParty.id !== undefined) {
            setBookingPartyModal(false);
            setMutatedData({
                ...mutatedData,
                bookingParty,
            });
        }
    };

    const [marketingModal, setMarketingModal] = useState(false);
    const setMarketingSelected = (marketing: DataUser) => {
        if (marketing && marketing.id !== undefined) {
            setMarketingModal(false);
            setMutatedData({
                ...mutatedData,
                marketing,
            });
        }
    };

    const [shipperModal, setShipperModal] = useState(false);
    const setShipperSelected = (shipper: DataContact) => {
        if (shipper && shipper.id !== undefined) {
            setShipperModal(false);
            setMutatedData({
                ...mutatedData,
                shipper,
            });
        }
    };

    const [consigneeModal, setConsigneeModal] = useState(false);
    const setConsigneeSelected = (consignee: DataContact) => {
        if (consignee && consignee.id !== undefined) {
            setConsigneeModal(false);
            setMutatedData({
                ...mutatedData,
                consignee,
            });
        }
    };
    const [placeReceiptModal, setPlaceReceiptModal] = useState(false);
    const setPlaceReceiptSelected = (receipt: DataCity) => {
        if (receipt && receipt.id !== undefined) {
            setPlaceReceiptModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    receipt
                }
            });
        }
    };
    const [placeDeliveryModal, setPlaceDeliveryModal] = useState(false);
    const setPlaceDeliverySelected = (delivery: DataCity) => {
        if (delivery && delivery.id !== undefined) {
            setPlaceDeliveryModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    delivery
                }
            });
        }
    };
    const [portColumn, setPortColumn] = useState<ColDef[]>([
        {
            field: "code",
            headerName: "Code",
            cellStyle: { textAlign: "center" },
        },
        { field: "portName", headerName: "Name" },
    ]);
    const [portLoadingModal, setPortLoadingModal] = useState(false);
    const setPortLoadingSelected = (portLoading: DataPort) => {
        if (portLoading && portLoading.id !== undefined) {
            setPortLoadingModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    portLoading
                }
            });
        }
    };
    const [portDischargeModal, setPortDischargeModal] = useState(false);
    const setPortDischargeSelected = (portDischarge: DataPort) => {
        if (portDischarge && portDischarge.id !== undefined) {
            setPortDischargeModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    portDischarge
                }
            });
        }
    };

    const [airportColumn, setAirportColumn] = useState<ColDef[]>([
        {
            field: "airportCode",
            headerName: "Code",
            cellStyle: { textAlign: "center" },
        },
        { field: "airportName", headerName: "Name" },
        { field: "city.name", headerName: "City" },
    ]);
    const [airportDepartureModal, setAirportDepartureModal] = useState(false);
    const setAirportDepartureSelected = (airportDeparture: DataAirport) => {
        if (airportDeparture && airportDeparture.id !== undefined) {
            setAirportDepartureModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    airportDeparture
                }
            });
        }
    };
    const [airportDestinationModal, setAirportDestinationModal] = useState(false);
    const setAirportDestinationSelected = (airportDestination: DataAirport) => {
        if (airportDestination && airportDestination.id !== undefined) {
            setAirportDestinationModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    airportDestination
                }
            });
        }
    };

    const [agentModal, setAgentModal] = useState(false);
    const setAgentSelected = (agent: DataContact) => {
        if (agent && agent.id !== undefined) {
            setAgentModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    agent
                }
            });
        }
    };
    const [emklModal, setEmklModal] = useState(false);
    const setEmklSelected = (emkl: DataContact) => {
        if (emkl && emkl.id !== undefined) {
            setEmklModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    emkl
                }
            });
        }
    };
    const [depoModal, setDepoModal] = useState(false);
    const setDepoSelected = (depo: DataContact) => {
        if (depo && depo.id !== undefined) {
            setDepoModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    depo
                }
            });
        }
    };
    const [carrierModal, setCarrierModal] = useState(false);
    const setCarrierSelected = (carrier: DataContact) => {
        if (carrier && carrier.id !== undefined) {
            setCarrierModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    carrier
                }
            });
        }
    };

    const [vesselColumn, setVesselColumn] = useState<ColDef[]>([
        {
            field: "code",
            headerName: "Code",
            cellStyle: { textAlign: "center" },
        },
        { field: "vesselName", headerName: "Name" },
    ]);
    const [vesselModal, setVesselModal] = useState(false);
    const setVesselSelected = (vessel: DataVessel) => {
        if (vessel && vessel.id !== undefined) {
            setVesselModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    vessel
                }
            });
        }
    };
    const [airlineColumn, setAirlineColumn] = useState<ColDef[]>([
        {
            field: "airlineCode",
            headerName: "Code",
            cellStyle: { textAlign: "center" },
        },
        { field: "airlineName", headerName: "Name" },
    ]);
    const [airlineModal, setAirlineModal] = useState(false);
    const setAirlineSelected = (airline: DataAirline) => {
        if (airline && airline.id !== undefined) {
            setAirlineModal(false);
            setMutatedData({
                ...mutatedData,
                bookingConfirmationDetail: {
                    ...mutatedData.bookingConfirmationDetail,
                    airline
                }
            });
        }
    };

    const [selectedIncomeCost, setSelectedIncomeCost] = useState(new EstimatedProfitLossItem())
    const [customerIncomeModal, setCustomerIncomeModal] = useState(false);
    const setCustomerIncomeSelected = (customer: DataContact) => {
        if (customer && customer.id !== undefined) {
            setCustomerIncomeModal(false);
            setSelectedIncomeCost({
                ...selectedIncomeCost,
                customer: customer,
                costToCost: false
            });
        }
    };

    const [accountModal, setAccountModal] = useState(false);
    const setAccountSelected = (account: DataAccounts) => {
        if (account && account.id !== undefined) {
            setAccountModal(false);
            setSelectedIncomeCost({
                ...selectedIncomeCost,
                account,
            });
        }
    };

    const [accountColumn, setAccountColumn] = useState<ColDef[]>([
        {
            field: "code",
            headerName: "Code",
            cellStyle: { textAlign: "center" },
        },
        { field: "accountName", headerName: "Name" },
    ]);
    const [incomeColumn, setIncomeColumn] = useState<ColDef[]>([
        {
            field: "transactionType",
            headerName: "Type",
            cellStyle: { textAlign: "center" },
        },
        { field: "customer.name", headerName: "Customer" },
        { field: "description", headerName: "Description" },
        { field: "convertedUSD", headerName: "Amount USD", valueFormatter: (p) => formatCurrencyUSD(p.value), },
        { field: "convertedIDR", headerName: "Amount IDR", valueFormatter: (p) => formatCurrencyIDR(p.value) },
        { field: "costToCost", headerName: "CTC", valueFormatter: (p) => p.value === true ? "Yes" : "No" },
        { field: "", headerName: "Sign" },
    ]);
    const [incomeModal, setIncomeModal] = useState(false)
    useEffect(() => {
        if (!incomeModal)
            setSelectedIncomeCost(new EstimatedProfitLossItem())
    }, [incomeModal])
    const openAddIncomeModal = (transactionType: TransactionType) => {
        const object = { ...selectedIncomeCost, id: generateUUID(), transactionType }
        setSelectedIncomeCost(object)
        setIncomeModal(true)
    }
    const closeIncomeModal = () => {
        setSelectedIncomeCost(new EstimatedProfitLossItem())
        setIncomeModal(false)
    }

    const setQuantity = (quantity: string) => {
        setSelectedIncomeCost(
            {
                ...selectedIncomeCost,
                quantity: parseInt(quantity.toString()),
                totalAmount: selectedIncomeCost?.perUnitCost ? selectedIncomeCost?.perUnitCost * (quantity != '' ? parseInt(quantity.toString()) : 1) : 0,
                convertedIDR: selectedIncomeCost?.kursType === KursType.IDR ? selectedIncomeCost?.perUnitCost * parseInt(quantity.toString()) : 0,
                convertedUSD: selectedIncomeCost?.kursType === KursType.USD ? selectedIncomeCost?.perUnitCost * parseInt(quantity.toString()) : 0,
            }
        )
    }
    const setUnitCost = (quantityCost: string) => {
        setSelectedIncomeCost(
            {
                ...selectedIncomeCost,
                perUnitCost: parseInt(quantityCost.toString()),
                totalAmount: selectedIncomeCost?.quantity ? selectedIncomeCost?.quantity * (quantityCost != '' ? parseInt(quantityCost.toString()) : 1) : 0,
                convertedIDR: selectedIncomeCost?.kursType === KursType.IDR ? selectedIncomeCost?.quantity * parseInt(quantityCost.toString()) : 0,
                convertedUSD: selectedIncomeCost?.kursType === KursType.USD ? selectedIncomeCost?.quantity * parseInt(quantityCost.toString()) : 0,
            }
        )
    }
    const addItemIncome = () => {
        if (mutatedData.bookingConfirmationProfitloss?.incomeCost) {
            console.log(mutatedData.bookingConfirmationProfitloss?.incomeCost.some(item => item.id === selectedIncomeCost.id))
            setMutatedData({
                ...mutatedData,
                bookingConfirmationProfitloss: {
                    ...mutatedData.bookingConfirmationProfitloss,
                    incomeCost: mutatedData.bookingConfirmationProfitloss?.incomeCost.some(item => item.id === selectedIncomeCost.id) ?
                        mutatedData.bookingConfirmationProfitloss?.incomeCost.map(item =>
                            item.id === selectedIncomeCost.id ? selectedIncomeCost : item
                        ) :
                        [...mutatedData.bookingConfirmationProfitloss?.incomeCost, selectedIncomeCost]
                }
            })
        } else {
            setMutatedData({
                ...mutatedData,
                bookingConfirmationProfitloss: {
                    ...mutatedData.bookingConfirmationProfitloss,
                    incomeCost: [
                        selectedIncomeCost
                    ]
                }
            })
        }
        closeIncomeModal()
    }
    const setIncomeRowSelection = (incomeCost: EstimatedProfitLossItem) => {
        if (incomeCost) {
            setSelectedIncomeCost({ ...incomeCost })
        }
    };
    const removeIncomeData = () => {
        setMutatedData({
            ...mutatedData,
            bookingConfirmationProfitloss: {
                ...mutatedData.bookingConfirmationProfitloss,
                incomeCost: mutatedData.bookingConfirmationProfitloss?.incomeCost.filter(item => item.id !== selectedIncomeCost.id)
            }
        })
        closeIncomeModal()
    }

    const marginIDR = useMemo(() => {
        if (mutatedData.bookingConfirmationProfitloss?.incomeCost && mutatedData.bookingConfirmationProfitloss?.incomeCost.length > 0) {
            return mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce(
                (prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.INCOME && !curr.costToCost ?
                        prev + (curr.convertedIDR > 0 ? curr.convertedIDR : 0) :
                        prev
                }, 0
            );
        }
        return 0;
    }, [mutatedData])

    const marginUSD = useMemo(() => {
        if (mutatedData.bookingConfirmationProfitloss?.incomeCost && mutatedData.bookingConfirmationProfitloss?.incomeCost.length > 0) {
            return mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce(
                (prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.INCOME && !curr.costToCost ?
                        prev + (curr.convertedUSD > 0 ? curr.convertedUSD : 0) :
                        prev
                }, 0
            );
        }
        return 0;
    }, [mutatedData])

    const margin = useMemo(() => {
        return marginIDR / mutatedData.bookingConfirmationProfitloss?.kursRate + marginUSD
    }, [marginIDR, marginUSD])

    const costIDR = useMemo(() => {
        if (mutatedData.bookingConfirmationProfitloss?.incomeCost && mutatedData.bookingConfirmationProfitloss?.incomeCost.length > 0) {
            return mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce(
                (prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.COST && !curr.costToCost ?
                        prev + (curr.convertedIDR > 0 ? curr.convertedIDR : 0) :
                        prev;
                }, 0
            );
        }
        return 0;
    }, [mutatedData])
    const costUSD = useMemo(() => {
        if (mutatedData.bookingConfirmationProfitloss?.incomeCost && mutatedData.bookingConfirmationProfitloss?.incomeCost.length > 0) {
            return mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce(
                (prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.COST && !curr.costToCost ?
                        prev + (curr.convertedUSD > 0 ? curr.convertedUSD : 0) :
                        prev;
                }, 0
            );
        }
        return 0;
    }, [mutatedData])
    const cost = useMemo(() => {
        return costIDR / mutatedData.bookingConfirmationProfitloss?.kursRate + costUSD
    }, [costIDR, costUSD])

    const profitIDR = useMemo(() => {
        return marginIDR - costIDR
    }, [marginIDR, costIDR])
    const profitUSD = useMemo(() => {
        return marginUSD - costUSD
    }, [marginUSD, costUSD])
    const profit = useMemo(() => {
        return margin - cost
    }, [margin, cost])

    const setBuyingRate = (value: string) => {
        const buyingRate: number | string = formatNumber(value)
        let kursRate: number | string = mutatedData.bookingConfirmationProfitloss?.kursRate
        if (value !== "") {
            if (mutatedData.bookingConfirmationProfitloss?.sellingRate) {
                kursRate = (parseInt(removeCommas(value)) + parseInt(removeCommas(mutatedData.bookingConfirmationProfitloss?.sellingRate.toString()))) / 2
            }
        }

        setMutatedData({
            ...mutatedData,
            bookingConfirmationProfitloss: {
                ...mutatedData.bookingConfirmationProfitloss,
                buyingRate,
                kursRate
            }
        })
    }
    const setSellingRate = (value: string) => {
        let sellingRate: number | string = formatNumber(value)
        let kursRate: number | string = mutatedData.bookingConfirmationProfitloss?.kursRate
        if (value !== "") {
            if (mutatedData.bookingConfirmationProfitloss?.buyingRate) {
                kursRate = (parseInt(removeCommas(value)) + parseInt(removeCommas(mutatedData.bookingConfirmationProfitloss?.buyingRate.toString()))) / 2
            }
        }

        setMutatedData({
            ...mutatedData,
            bookingConfirmationProfitloss: {
                ...mutatedData.bookingConfirmationProfitloss,
                sellingRate,
                kursRate
            }
        })
    }

    const handleSaveClicked = () => {
        const updatedData = {
            ...mutatedData,
            bookingConfirmationProfitloss: {
                ...mutatedData.bookingConfirmationProfitloss,
                marginRatioProfit: (profit / margin) * 100 || 0,
                marginRatioCost: (profit / cost) * 100 || 0,

                incomeCost: mutatedData.bookingConfirmationProfitloss?.incomeCost ? mutatedData.bookingConfirmationProfitloss.incomeCost.map(incomeCost => {
                    const { account, customer, id, ...data } = incomeCost
                    return { ...data, accountId: account?.id, customerId: customer?.id }
                }) : [],
                totalIncomeIDR: mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.INCOME && !curr.costToCost ? prev + (curr.convertedIDR || 0) : prev;
                }, 0) || 0,

                totalCostIDR: mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.COST && !curr.costToCost ? prev + (curr.convertedIDR || 0) : prev;
                }, 0) || 0,

                totalIncomeUSD: mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.INCOME && !curr.costToCost ? prev + (curr.convertedUSD || 0) : prev;
                }, 0) || 0,

                totalCostUSD: mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.COST && !curr.costToCost ? prev + (curr.convertedUSD || 0) : prev;
                }, 0) || 0,

                totalIDR: mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.INCOME && !curr.costToCost ? prev + (curr.convertedIDR || 0) : prev;
                }, 0) || 0 - mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.COST && !curr.costToCost ? prev + (curr.convertedIDR || 0) : prev;
                }, 0),

                totalUSD: mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.INCOME && !curr.costToCost ? prev + (curr.convertedUSD || 0) : prev;
                }, 0) || 0 - mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev: number, curr: EstimatedProfitLossItem) => {
                    return curr.transactionType === TransactionType.COST && !curr.costToCost ? prev + (curr.convertedUSD || 0) : prev;
                }, 0),
                buyingRate: mutatedData.bookingConfirmationProfitloss?.buyingRate ? removeCommas(mutatedData.bookingConfirmationProfitloss?.buyingRate.toString()) : '',
                sellingRate: mutatedData.bookingConfirmationProfitloss?.sellingRate ? removeCommas(mutatedData.bookingConfirmationProfitloss?.sellingRate.toString()) : '',
            }
        };
        setMutatedData(updatedData);
        save(updatedData);
    }

    return (
        <Dialog open={open} onOpenChange={close}>
            <DialogContent className="min-w-[100vw] max-h-[95vh] overflow-y-auto pt-0">
                <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b">
                    <DialogTitle>Booking Confirmation - Detail</DialogTitle>
                    <DialogDescription className="mt-2">
                        <Button
                            onClick={handleSaveClicked}
                            variant={"ghost"}
                            size={"sm"}
                            type="submit"
                            className="hover:bg-gray-200"
                        >
                            <FilePlusIcon className="mr-2 h-4 w-4" />
                            Save
                        </Button>
                        <Button
                            onClick={close}
                            variant={"ghost"}
                            size={"sm"}
                            className="hover:bg-gray-200"
                        >
                            <Cross2Icon className="mr-2 h-4 w-4" />
                            Back
                        </Button>
                        <Button
                            onClick={close}
                            variant={"ghost"}
                            size={"sm"}
                            className="hover:bg-gray-200"
                        >
                            <IoMdPrint className="mr-2 h-4 w-4" />
                            Print
                        </Button>
                        <Button
                            onClick={close}
                            variant={"ghost"}
                            size={"sm"}
                            className="hover:bg-gray-200"
                        >
                            <FaCheck className="mr-2 h-4 w-4" />
                            Approval
                        </Button>
                        <Button
                            onClick={close}
                            variant={"ghost"}
                            size={"sm"}
                            className="hover:bg-gray-200"
                        >
                            <Cross2Icon className="mr-2 h-4 w-4" />
                            Add New
                        </Button>
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-12 gap-y-4">
                    <div className="row-span-4 col-span-4 grid gap-4 py-4">
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="code" className="text-right">
                                Booking Number
                            </Label>
                            <Input
                                id="code"
                                className="col-span-3"
                                disabled
                                value={mutatedData.bookingNumber}
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="int-name" className="text-right">
                                Reference
                            </Label>
                            <Input
                                id="int-name"
                                className="col-span-3"
                                disabled
                                value={mutatedData.reference}
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="initial-company" className="text-right">
                                Booking Date <span className="text-red-500">*</span>
                            </Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "justify-start text-left font-normal col-span-3",
                                            !mutatedData.bookingDate && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {mutatedData.bookingDate ? format(mutatedData.bookingDate, "yyyy-MM-dd") : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={new Date(mutatedData.bookingDate)}
                                        onSelect={(date: Date | undefined) => {
                                            if (date) {
                                                setMutatedData({ ...mutatedData, bookingDate: format(date, 'yyyy-MM-dd') });
                                            }
                                        }}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="initial-company" className="text-right">
                                Job Type <span className="text-red-500">*</span>
                            </Label>
                            <Select
                                value={mutatedData?.job?.jobCode}
                                onValueChange={(value) =>
                                    setMutatedData({
                                        ...mutatedData,
                                        job: jobsData.find((job: DataJob) => job.jobCode === value),
                                    })
                                }
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Select Job" />
                                </SelectTrigger>
                                <SelectContent>
                                    {jobsData.map(
                                        (job: DataJob, index: number) => {
                                            return (
                                                <SelectItem key={index} value={job.jobCode}>
                                                    {job.jobName}
                                                </SelectItem>
                                            );
                                        }
                                    )}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="initial-company" className="text-right">
                                Principle By <span className="text-red-500">*</span>
                            </Label>
                            <Select
                                value={mutatedData?.principle?.id}
                                onValueChange={(value) =>
                                    setMutatedData({
                                        ...mutatedData,
                                        principle: principlesData.find((principle: DataPrinciples) => principle.id === value),
                                    })
                                }
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Select Principle" />
                                </SelectTrigger>
                                <SelectContent>
                                    {principlesData.map(
                                        (principle: DataPrinciples, index: number) => {
                                            return (
                                                <SelectItem key={index} value={principle?.id || ''}>
                                                    {principle.name}
                                                </SelectItem>
                                            );
                                        }
                                    )}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 gap-4 items-center">
                            <Label htmlFor="initial-company" className="text-right">
                                Ref. SI from Shipper
                            </Label>
                            <Input
                                id="initial-company"
                                className="col-span-3"
                                value={mutatedData.refShipper}
                                disabled
                            />
                        </div>

                        <div className="border rounded">
                            <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                Customer
                            </h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="city" className="text-right">
                                        Name <span className="text-red-500">*</span>
                                    </Label>
                                    <div className="col-span-3 flex gap-2">
                                        <Input
                                            id="customer_code"
                                            className="w-16"
                                            disabled
                                            value={mutatedData.customer?.id}
                                        />
                                        <ModalTable
                                            title="List Customer"
                                            loading={false}
                                            trigger={":"}
                                            open={customerModal}
                                            onOpenChange={(open) => {
                                                setCustomPagination({ searchByContactType: 'Agent, Shipper, Consignee' })
                                                contactsPagination.getList({ limit: 10, page: 1, searchByContactType: 'Agent, Shipper, Consignee' })
                                                setCustomerModal(open);
                                            }}
                                            columnDefs={contactColumn}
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
                                        />
                                        <Input
                                            id="customer_name"
                                            className="flex-1"
                                            disabled
                                            value={mutatedData.customer?.name}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Address
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.customerAddress}
                                        onChange={(e) =>
                                            setMutatedData({ ...mutatedData, customerAddress: e.target.value })
                                        }
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        PIC <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.customerPic}
                                        onChange={(e) =>
                                            setMutatedData({ ...mutatedData, customerPic: e.target.value })
                                        }
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Email
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.customerEmail}
                                        onChange={(e) =>
                                            setMutatedData({ ...mutatedData, customerEmail: e.target.value })
                                        }
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Phone
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.customerPhone}
                                        onChange={(e) =>
                                            setMutatedData({ ...mutatedData, customerPhone: e.target.value })
                                        }
                                    />
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Credit Term
                                    </Label>
                                    <NumericFormat
                                        value={mutatedData.customer?.creditTermIDR}
                                        customInput={Input}
                                        className="col-span-3"
                                        thousandSeparator
                                        prefix={"Rp "}
                                        disabled
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="border rounded">
                            <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                Booking Party
                            </h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="city" className="text-right">
                                        Name
                                    </Label>
                                    <div className="col-span-3 flex gap-2">
                                        <Input
                                            id="booking_party_code"
                                            className="w-16"
                                            disabled
                                            value={mutatedData.bookingParty?.id}
                                        />
                                        <ModalTable
                                            title="List Booking Party"
                                            loading={false}
                                            trigger={":"}
                                            open={bookingPartyModal}
                                            onOpenChange={(open) => {
                                                setCustomPagination({})
                                                contactsPagination.getList({ limit: 10, page: 1 })
                                                setBookingPartyModal(open)
                                            }}
                                            columnDefs={contactColumn}
                                            rowData={contactsData}
                                            dataOnly
                                            setRowSelection={setbookingPartySelected}
                                            contentClassName="min-w-[50vw]"

                                            limit={contactsPagination.limit}
                                            setLimit={contactsPagination.setLimit}
                                            currentPage={contactsPagination.currentPage}
                                            totalData={contactsPagination.totalData}
                                            totalPages={contactsPagination.totalPages}
                                            setPage={contactsPagination.setPage}
                                        />
                                        <Input
                                            id="booking_party_name"
                                            className="flex-1"
                                            disabled
                                            value={mutatedData.bookingParty?.name}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <Label htmlFor="initial-company" className="text-right">
                                        Address
                                    </Label>
                                    <Input
                                        id="initial-company"
                                        className="col-span-3"
                                        value={mutatedData.bookingParty?.contactAddress?.[0]?.address || mutatedData?.bookingPartyAddress}
                                        disabled
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-start-6 col-span-7 grid grid-cols-4 gap-x-4">
                        <div className="border rounded">
                            <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                Booking Status
                            </h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <Select
                                    value={'New'}
                                    disabled
                                >
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Select Principle" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectContent>
                                            <SelectItem value="New">New</SelectItem>
                                            <SelectItem value="Edit">Edit</SelectItem>
                                        </SelectContent>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="border rounded">
                            <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                Approval Date
                            </h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <Input
                                    id="int-name"
                                    className="col-span-3"
                                    value={mutatedData.approvalData}
                                    disabled
                                />
                            </div>
                        </div>
                        <div className="col-span-2 border rounded">
                            <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                Shipment Status
                            </h1>
                            <div className="p-2 overflow-y-auto space-y-2">
                                <div className="grid grid-cols-4 gap-4 items-center">
                                    <div className="col-span-3 flex flex-wrap gap-x-4 gap-y-3">
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="freehand"
                                                checked={mutatedData.shipmentStatus == "Freehand"}
                                                onCheckedChange={(checked) => {
                                                    if (checked) {
                                                        setMutatedData({
                                                            ...mutatedData,
                                                            shipmentStatus: "Freehand",
                                                        });
                                                    } else {
                                                        setMutatedData({
                                                            ...mutatedData,
                                                            shipmentStatus: "",
                                                        });
                                                    }
                                                }}
                                            />
                                            <label
                                                htmlFor="freehand"
                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                Freehand
                                            </label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="nominate"
                                                checked={mutatedData.shipmentStatus == "Nominate"}
                                                onCheckedChange={(checked) => {
                                                    if (checked) {
                                                        setMutatedData({
                                                            ...mutatedData,
                                                            shipmentStatus: "Nominate",
                                                        });
                                                    } else {
                                                        setMutatedData({
                                                            ...mutatedData,
                                                            shipmentStatus: "",
                                                        });
                                                    }
                                                }}
                                            />
                                            <label
                                                htmlFor="nominate"
                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                Nominate
                                            </label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="corporate"
                                                checked={mutatedData.shipmentStatus == "Corporate"}
                                                onCheckedChange={(checked) => {
                                                    if (checked) {
                                                        setMutatedData({
                                                            ...mutatedData,
                                                            shipmentStatus: "Corporate",
                                                        });
                                                    } else {
                                                        setMutatedData({
                                                            ...mutatedData,
                                                            shipmentStatus: "",
                                                        });
                                                    }
                                                }}
                                            />
                                            <label
                                                htmlFor="corporate"
                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                Corporate
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <hr />
                                <div className="grid grid-cols-6 gap-4 items-center">
                                    <Label
                                        htmlFor="marketing_name"
                                        className="text-right col-span-2"
                                    >
                                        Marketing Name
                                    </Label>
                                    <Input
                                        id="marketing_name"
                                        className="col-span-3"
                                        value={mutatedData.marketing?.name || mutatedData.marketingUser?.name}
                                    />
                                    <ModalTable
                                        title="List Marketing"
                                        loading={false}
                                        trigger={":"}
                                        open={marketingModal}
                                        onOpenChange={(open) => {
                                            usersPagination.getList({ limit: 10, page: 1, departmentName: 'Marketing' });
                                            setMarketingModal(open)
                                        }}
                                        columnDefs={contactColumn}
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
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border rounded col-start-7 col-span-5">
                        <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                            Shipper
                        </h1>
                        <div className="p-2 overflow-y-auto space-y-2">
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="shipper" className="text-right">
                                    Name
                                </Label>
                                <div className="col-span-3 flex gap-2">
                                    <Input id="shipper_code" className="w-16" disabled value={mutatedData.shipper?.id} />
                                    <ModalTable
                                        title="List Shipper"
                                        loading={false}
                                        trigger={":"}
                                        open={shipperModal}
                                        onOpenChange={(open) => {
                                            setCustomPagination({ searchByContactType: 'Shipper' })
                                            contactsPagination.getList({ limit: 10, page: 1, searchByContactType: 'Shipper' })
                                            setShipperModal(open)
                                        }}
                                        columnDefs={contactColumn}
                                        rowData={contactsData}
                                        dataOnly
                                        setRowSelection={setShipperSelected}
                                        contentClassName="min-w-[50vw]"

                                        limit={contactsPagination.limit}
                                        setLimit={contactsPagination.setLimit}
                                        currentPage={contactsPagination.currentPage}
                                        totalData={contactsPagination.totalData}
                                        totalPages={contactsPagination.totalPages}
                                        setPage={contactsPagination.setPage}
                                    />
                                    <Input id="continent_name" className="flex-1" disabled value={mutatedData.shipper?.name} />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="shipper_address" className="text-right">
                                    Address
                                </Label>
                                <Input
                                    id="shipper_address"
                                    className="col-span-3"
                                    disabled
                                    value={mutatedData.shipper?.contactAddress?.[0]?.address || mutatedData?.shipperAddress}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="border rounded row-start-3 col-start-7 col-span-5">
                        <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                            Consignee
                        </h1>
                        <div className="p-2 overflow-y-auto space-y-2">
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="city" className="text-right">
                                    Name
                                </Label>
                                <div className="col-span-3 flex gap-2">
                                    <Input id="consignee_code" className="w-16" disabled value={mutatedData.consignee?.id} />
                                    <ModalTable
                                        title="List Consignee"
                                        loading={false}
                                        trigger={":"}
                                        open={consigneeModal}
                                        onOpenChange={(open) => {
                                            setCustomPagination({ searchByContactType: 'Consignee' })
                                            contactsPagination.getList({ limit: 10, page: 1, searchByContactType: 'Consignee' });
                                            setConsigneeModal(open)
                                        }}
                                        columnDefs={contactColumn}
                                        rowData={contactsData}
                                        dataOnly
                                        setRowSelection={setConsigneeSelected}
                                        contentClassName="min-w-[50vw]"

                                        limit={contactsPagination.limit}
                                        setLimit={contactsPagination.setLimit}
                                        currentPage={contactsPagination.currentPage}
                                        totalData={contactsPagination.totalData}
                                        totalPages={contactsPagination.totalPages}
                                        setPage={contactsPagination.setPage}
                                    />
                                    <Input id="consignee_name" className="flex-1" disabled value={mutatedData.consignee?.name} />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-4 items-center">
                                <Label htmlFor="initial-company" className="text-right">
                                    Address
                                </Label>
                                <Input
                                    id="initial-company"
                                    className="col-span-3"
                                    value={mutatedData.consignee?.contactAddress?.[0]?.address || mutatedData?.consigneeAddress}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-y-4">
                    <div className="col-span-10 grid gap-4 py-4">
                        <Tabs defaultValue="details" className="border">
                            <TabsList>
                                <TabsTrigger value="details">Details</TabsTrigger>
                                <TabsTrigger value="cargo">Cargo</TabsTrigger>
                                <TabsTrigger value="estimated">
                                    Estimated Profit Loss
                                </TabsTrigger>
                            </TabsList>
                            <TabsContent value="details" className="grid gap-y-8 pb-6">
                                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="receipt" className="text-right">
                                            Place of Receipt <span className="text-red-500">*</span>
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input
                                                id="receipt_code"
                                                className="w-16"
                                                disabled
                                                value={mutatedData.bookingConfirmationDetail?.receipt?.internationalCode}
                                            />
                                            <ModalTable
                                                title="List City"
                                                loading={false}
                                                trigger={":"}
                                                open={placeReceiptModal}
                                                onOpenChange={setPlaceReceiptModal}
                                                columnDefs={cityColumn}
                                                rowData={citiesData}
                                                dataOnly
                                                setRowSelection={setPlaceReceiptSelected}

                                                limit={citiesPagination.limit}
                                                setLimit={citiesPagination.setLimit}
                                                currentPage={citiesPagination.currentPage}
                                                totalData={citiesPagination.totalData}
                                                totalPages={citiesPagination.totalPages}
                                                setPage={citiesPagination.setPage}
                                            />
                                            <Input
                                                id="receipt_name"
                                                className="flex-1"
                                                disabled
                                                value={mutatedData.bookingConfirmationDetail?.receipt?.name}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Place of Delivery <span className="text-red-500">*</span>
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input
                                                id="continent_code"
                                                className="w-16"
                                                disabled
                                                value={mutatedData.bookingConfirmationDetail?.delivery?.internationalCode}
                                            />
                                            <ModalTable
                                                title="List City"
                                                loading={false}
                                                trigger={":"}
                                                open={placeDeliveryModal}
                                                onOpenChange={setPlaceDeliveryModal}
                                                columnDefs={cityColumn}
                                                rowData={citiesData}
                                                dataOnly
                                                setRowSelection={setPlaceDeliverySelected}

                                                limit={citiesPagination.limit}
                                                setLimit={citiesPagination.setLimit}
                                                currentPage={citiesPagination.currentPage}
                                                totalData={citiesPagination.totalData}
                                                totalPages={citiesPagination.totalPages}
                                                setPage={citiesPagination.setPage}
                                            />
                                            <Input
                                                id="continent_name"
                                                className="flex-1"
                                                disabled
                                                value={mutatedData.bookingConfirmationDetail?.delivery?.name}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Port of Loading <span className="text-red-500">*</span>
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input
                                                id="port_loading_code"
                                                className="w-16"
                                                disabled
                                                value={mutatedData.bookingConfirmationDetail?.portLoading?.code}
                                            />
                                            <ModalTable
                                                title="List Port"
                                                loading={false}
                                                trigger={":"}
                                                open={portLoadingModal}
                                                onOpenChange={setPortLoadingModal}
                                                columnDefs={portColumn}
                                                rowData={portsData}
                                                dataOnly
                                                setRowSelection={setPortLoadingSelected}

                                                limit={portsPagination.limit}
                                                setLimit={portsPagination.setLimit}
                                                currentPage={portsPagination.currentPage}
                                                totalData={portsPagination.totalData}
                                                totalPages={portsPagination.totalPages}
                                                setPage={portsPagination.setPage}
                                            />
                                            <Input
                                                id="port_loading_name"
                                                className="flex-1"
                                                disabled
                                                value={mutatedData.bookingConfirmationDetail?.portLoading?.portName}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Port of Discharge <span className="text-red-500">*</span>
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="continent_code" className="w-16" disabled value={mutatedData.bookingConfirmationDetail?.portDischarge?.code} />
                                            <ModalTable
                                                title="List Port"
                                                loading={false}
                                                trigger={":"}
                                                open={portDischargeModal}
                                                onOpenChange={setPortDischargeModal}
                                                columnDefs={portColumn}
                                                rowData={portsData}
                                                dataOnly
                                                setRowSelection={setPortDischargeSelected}

                                                limit={portsPagination.limit}
                                                setLimit={portsPagination.setLimit}
                                                currentPage={portsPagination.currentPage}
                                                totalData={portsPagination.totalData}
                                                totalPages={portsPagination.totalPages}
                                                setPage={portsPagination.setPage}
                                            />
                                            <Input id="continent_name" className="flex-1" disabled value={mutatedData.bookingConfirmationDetail?.portDischarge?.portName} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Airport Departure
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="airport_departure_code" className="w-16" disabled value={mutatedData.bookingConfirmationDetail?.airportDeparture?.airportCode} />
                                            <ModalTable
                                                title="List Airport"
                                                loading={false}
                                                trigger={":"}
                                                open={airportDepartureModal}
                                                onOpenChange={setAirportDepartureModal}
                                                columnDefs={airportColumn}
                                                rowData={airportsData}
                                                dataOnly
                                                setRowSelection={setAirportDepartureSelected}

                                                limit={airportsPagination.limit}
                                                setLimit={airportsPagination.setLimit}
                                                currentPage={airportsPagination.currentPage}
                                                totalData={airportsPagination.totalData}
                                                totalPages={airportsPagination.totalPages}
                                                setPage={airportsPagination.setPage}
                                            />
                                            <Input id="airport_departure_name" className="flex-1" disabled value={mutatedData.bookingConfirmationDetail?.airportDeparture?.airportName} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="city" className="text-right">
                                            Airport Destination
                                        </Label>
                                        <div className="col-span-3 flex gap-2">
                                            <Input id="airport_destination_code" className="w-16" disabled value={mutatedData.bookingConfirmationDetail?.airportDestination?.airportCode} />
                                            <ModalTable
                                                title="List Airport"
                                                loading={false}
                                                trigger={":"}
                                                open={airportDestinationModal}
                                                onOpenChange={setAirportDestinationModal}
                                                columnDefs={airportColumn}
                                                rowData={airportsData}
                                                dataOnly
                                                setRowSelection={setAirportDestinationSelected}

                                                limit={airportsPagination.limit}
                                                setLimit={airportsPagination.setLimit}
                                                currentPage={airportsPagination.currentPage}
                                                totalData={airportsPagination.totalData}
                                                totalPages={airportsPagination.totalPages}
                                                setPage={airportsPagination.setPage}
                                            />
                                            <Input id="airport_destination_name" className="flex-1" disabled value={mutatedData.bookingConfirmationDetail?.airportDestination?.airportName} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="code" className="text-right">
                                            Final Destination
                                        </Label>
                                        <Input
                                            id="code"
                                            className="col-span-3"
                                            value={mutatedData.bookingConfirmationDetail?.finalDestination}
                                            onChange={
                                                (e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationDetail: {
                                                            ...mutatedData.bookingConfirmationDetail,
                                                            finalDestination: e.target.value,
                                                        }
                                                    })
                                                }
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="h-1 border-t border-gray-200 border-dashed"></div>

                                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                                    <div className="row-span-3 grid gap-y-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                ETD
                                            </Label>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant={"outline"}
                                                        className={cn(
                                                            "justify-start text-left font-normal col-span-3",
                                                            !mutatedData.bookingConfirmationDetail?.estimateTimeDelivery && "text-muted-foreground"
                                                        )}
                                                    >
                                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                                        {mutatedData.bookingConfirmationDetail?.estimateTimeDelivery ? format(mutatedData.bookingConfirmationDetail?.estimateTimeDelivery, "yyyy-MM-dd") : <span>Pick a date</span>}
                                                    </Button>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={new Date(mutatedData.bookingConfirmationDetail?.estimateTimeDelivery)}
                                                        onSelect={(date: Date | undefined) => {
                                                            if (date) {
                                                                {
                                                                    setMutatedData({
                                                                        ...mutatedData,
                                                                        bookingConfirmationDetail: {
                                                                            ...mutatedData.bookingConfirmationDetail,
                                                                            estimateTimeDelivery: format(date, 'yyyy-MM-dd'),
                                                                        }
                                                                    });
                                                                }
                                                            }
                                                        }}
                                                        initialFocus
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                ETA
                                            </Label>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant={"outline"}
                                                        className={cn(
                                                            "justify-start text-left font-normal col-span-3",
                                                            !mutatedData.bookingConfirmationDetail?.estimateTimeArrival && "text-muted-foreground"
                                                        )}
                                                    >
                                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                                        {mutatedData.bookingConfirmationDetail?.estimateTimeArrival ? format(mutatedData.bookingConfirmationDetail?.estimateTimeArrival, "yyyy-MM-dd") : <span>Pick a date</span>}
                                                    </Button>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={new Date(mutatedData.bookingConfirmationDetail?.estimateTimeArrival)}
                                                        onSelect={(date: Date | undefined) => {
                                                            if (date) {
                                                                setMutatedData({
                                                                    ...mutatedData,
                                                                    bookingConfirmationDetail: {
                                                                        ...mutatedData.bookingConfirmationDetail,
                                                                        estimateTimeArrival: format(date, 'yyyy-MM-dd'),
                                                                    }
                                                                });
                                                            }
                                                        }}
                                                        initialFocus
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="agent" className="text-right">
                                                Agent Name
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="agent_code" className="w-16" disabled
                                                    value={mutatedData.bookingConfirmationDetail?.agent?.id} />
                                                <ModalTable
                                                    title="List Agent"
                                                    loading={false}
                                                    trigger={":"}
                                                    open={agentModal}
                                                    onOpenChange={(open) => {
                                                        setCustomPagination({ searchByContactType: 'Agent' })
                                                        contactsPagination.getList({ limit: 10, page: 1, searchByContactType: 'Agent' });
                                                        setAgentModal(open)
                                                    }}
                                                    columnDefs={contactColumn}
                                                    rowData={contactsData}
                                                    dataOnly
                                                    setRowSelection={setAgentSelected}
                                                    contentClassName="min-w-[50vw]"

                                                    limit={contactsPagination.limit}
                                                    setLimit={contactsPagination.setLimit}
                                                    currentPage={contactsPagination.currentPage}
                                                    totalData={contactsPagination.totalData}
                                                    totalPages={contactsPagination.totalPages}
                                                    setPage={contactsPagination.setPage}
                                                />
                                                <Input
                                                    id="agent_name"
                                                    className="flex-1"
                                                    disabled
                                                    value={mutatedData.bookingConfirmationDetail?.agent?.name}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                EMKL Name
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="emkl_code" className="w-16" disabled
                                                    value={mutatedData.bookingConfirmationDetail?.emkl?.id} />
                                                <ModalTable
                                                    title="List EMKL"
                                                    loading={false}
                                                    trigger={":"}
                                                    open={emklModal}
                                                    onOpenChange={(open) => {
                                                        setCustomPagination({ searchByContactType: 'EMKL' })
                                                        contactsPagination.getList({ limit: 10, page: 1, searchByContactType: 'EMKL' });
                                                        setEmklModal(open)
                                                    }}
                                                    columnDefs={contactColumn}
                                                    rowData={contactsData}
                                                    dataOnly
                                                    setRowSelection={setEmklSelected}
                                                    contentClassName="min-w-[50vw]"

                                                    limit={contactsPagination.limit}
                                                    setLimit={contactsPagination.setLimit}
                                                    currentPage={contactsPagination.currentPage}
                                                    totalData={contactsPagination.totalData}
                                                    totalPages={contactsPagination.totalPages}
                                                    setPage={contactsPagination.setPage}
                                                />
                                                <Input
                                                    id="emkl_name"
                                                    className="flex-1"
                                                    disabled
                                                    value={mutatedData.bookingConfirmationDetail?.emkl?.name}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Depo Name
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="depo_code" className="w-16" disabled
                                                    value={mutatedData.bookingConfirmationDetail?.depo?.id} />
                                                <ModalTable
                                                    title="List Depo"
                                                    loading={false}
                                                    trigger={":"}
                                                    open={depoModal}
                                                    onOpenChange={(open) => {
                                                        setCustomPagination({ searchByContactType: 'Depo' })
                                                        contactsPagination.getList({ limit: 10, page: 1, searchByContactType: 'Depo' });
                                                        setDepoModal(open)
                                                    }}
                                                    columnDefs={contactColumn}
                                                    rowData={contactsData}
                                                    dataOnly
                                                    setRowSelection={setDepoSelected}
                                                    contentClassName="min-w-[50vw]"

                                                    limit={contactsPagination.limit}
                                                    setLimit={contactsPagination.setLimit}
                                                    currentPage={contactsPagination.currentPage}
                                                    totalData={contactsPagination.totalData}
                                                    totalPages={contactsPagination.totalPages}
                                                    setPage={contactsPagination.setPage}
                                                />
                                                <Input
                                                    id="depo_name"
                                                    className="flex-1"
                                                    disabled
                                                    value={mutatedData.bookingConfirmationDetail?.depo?.name}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Carrier Name
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="carrier_code" className="w-16" disabled
                                                    value={mutatedData.bookingConfirmationDetail?.carrier?.id} />
                                                <ModalTable
                                                    title="List Carrier"
                                                    loading={false}
                                                    trigger={":"}
                                                    open={carrierModal}
                                                    onOpenChange={(open) => {
                                                        setCustomPagination({ searchByContactType: 'Carrier' })
                                                        contactsPagination.getList({ limit: 10, page: 1, searchByContactType: 'Carrier' });
                                                        setCarrierModal(open)
                                                    }}
                                                    columnDefs={contactColumn}
                                                    rowData={contactsData}
                                                    dataOnly
                                                    setRowSelection={setCarrierSelected}
                                                    contentClassName="min-w-[50vw]"

                                                    limit={contactsPagination.limit}
                                                    setLimit={contactsPagination.setLimit}
                                                    currentPage={contactsPagination.currentPage}
                                                    totalData={contactsPagination.totalData}
                                                    totalPages={contactsPagination.totalPages}
                                                    setPage={contactsPagination.setPage}
                                                />
                                                <Input
                                                    id="carrier_name"
                                                    className="flex-1"
                                                    disabled
                                                    value={mutatedData.bookingConfirmationDetail?.carrier?.name}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="int-name" className="text-right">
                                                Service Type <span className="text-red-500">*</span>
                                            </Label>
                                            <RadioGroup
                                                defaultValue="option-one"
                                                className="col-span-3 grid grid-cols-3 gap-x-4 gap-y-3 p-2 border"
                                                value={mutatedData.bookingConfirmationDetail?.serviceType}
                                                onValueChange={(e) => setMutatedData({
                                                    ...mutatedData, bookingConfirmationDetail: {
                                                        ...mutatedData.bookingConfirmationDetail,
                                                        serviceType: e
                                                    }
                                                })}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="CY-CY" id="option-one" />
                                                    <Label htmlFor="option-one">CY-CY</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="CY-DOOR" id="option-two" />
                                                    <Label htmlFor="option-two">CY-DOOR</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem
                                                        value="DOOR-CY"
                                                        id="option-three"
                                                    />
                                                    <Label htmlFor="option-three">DOOR-CY</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem
                                                        value="DOOR-DOOR"
                                                        id="option-four"
                                                    />
                                                    <Label htmlFor="option-four">DOOR-DOOR</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem
                                                        value="None"
                                                        id="option-five"
                                                    />
                                                    <Label htmlFor="option-five">None</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="int-name" className="text-right">
                                                Freight <span className="text-red-500">*</span>
                                            </Label>
                                            <RadioGroup
                                                defaultValue="option-one"
                                                className="col-span-3 flex gap-x-4 gap-y-3"
                                                value={mutatedData.bookingConfirmationDetail?.freight}
                                                onValueChange={(e) => setMutatedData({
                                                    ...mutatedData, bookingConfirmationDetail: {
                                                        ...mutatedData.bookingConfirmationDetail,
                                                        freight: e
                                                    }
                                                })}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="Collect" id="option-one" />
                                                    <Label htmlFor="option-one">Collect</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="Prepaid" id="option-two" />
                                                    <Label htmlFor="option-two">Prepaid</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="int-name" className="text-right">
                                                Volume <span className="text-red-500">*</span>
                                            </Label>
                                            <RadioGroup
                                                defaultValue="option-one"
                                                className="col-span-3 flex gap-x-4 gap-y-3"
                                                value={mutatedData.bookingConfirmationDetail?.volumeType}
                                                onValueChange={
                                                    (e) => setMutatedData({
                                                        ...mutatedData, bookingConfirmationDetail: {
                                                            ...mutatedData.bookingConfirmationDetail,
                                                            volumeType: e
                                                        }
                                                    })
                                                }
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="FCL" id="option-one" />
                                                    <Label htmlFor="option-one">FCL</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="LCL" id="option-two" />
                                                    <Label htmlFor="option-two">LCL</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem
                                                        value="OTHER"
                                                        id="option-three"
                                                    />
                                                    <Label htmlFor="option-three">OTHER</Label>
                                                </div>
                                            </RadioGroup>
                                            <div className="col-start-2 col-span-3 flex gap-2 flex-wrap p-2 border">
                                                <div className="flex gap-x-2 items-center">
                                                    <Input
                                                        id="lengthValue"
                                                        className="w-16"
                                                        value={mutatedData.bookingConfirmationDetail?.lengthValue}
                                                        onChange={(e) => setMutatedData({
                                                            ...mutatedData, bookingConfirmationDetail: {
                                                                ...mutatedData.bookingConfirmationDetail,
                                                                lengthValue: parseInt(e.target.value)
                                                            }
                                                        })}
                                                    />
                                                    <Label htmlFor="lengthValue" className="text-right">
                                                        x 20
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input
                                                        id="widthValue"
                                                        className="w-16"
                                                        value={mutatedData.bookingConfirmationDetail?.widthValue}
                                                        onChange={(e) => setMutatedData({
                                                            ...mutatedData, bookingConfirmationDetail: {
                                                                ...mutatedData.bookingConfirmationDetail,
                                                                widthValue: parseInt(e.target.value)
                                                            }
                                                        })}
                                                    />
                                                    <Label htmlFor="widthValue" className="text-right">
                                                        x 40
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input
                                                        id="heightValue"
                                                        className="w-16"
                                                        value={mutatedData.bookingConfirmationDetail?.heightValue}
                                                        onChange={(e) => setMutatedData({
                                                            ...mutatedData, bookingConfirmationDetail: {
                                                                ...mutatedData.bookingConfirmationDetail,
                                                                heightValue: parseInt(e.target.value)
                                                            }
                                                        })}
                                                    />
                                                    <Label htmlFor="heightValue" className="text-right">
                                                        x HC
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input
                                                        id="cbmValue"
                                                        className="w-20"
                                                        value={mutatedData.bookingConfirmationDetail?.cbmValue}
                                                        onChange={(e) => setMutatedData({
                                                            ...mutatedData, bookingConfirmationDetail: {
                                                                ...mutatedData.bookingConfirmationDetail,
                                                                cbmValue: parseInt(e.target.value)
                                                            }
                                                        })}
                                                    />
                                                    <Label htmlFor="cbmValue" className="text-right">
                                                        x CBM
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input
                                                        id="kgsValue"
                                                        className="w-20"
                                                        value={mutatedData.bookingConfirmationDetail?.kgsValue}
                                                        onChange={(e) => setMutatedData({
                                                            ...mutatedData, bookingConfirmationDetail: {
                                                                ...mutatedData.bookingConfirmationDetail,
                                                                kgsValue: parseInt(e.target.value)
                                                            }
                                                        })}
                                                    />
                                                    <Label htmlFor="kgsValue" className="text-right">
                                                        x KGS
                                                    </Label>
                                                </div>
                                                <div className="flex gap-x-2 items-center">
                                                    <Input
                                                        id="collieValue"
                                                        className="w-20"
                                                        value={mutatedData.bookingConfirmationDetail?.collieValue}
                                                        onChange={(e) => setMutatedData({
                                                            ...mutatedData, bookingConfirmationDetail: {
                                                                ...mutatedData.bookingConfirmationDetail,
                                                                collieValue: parseInt(e.target.value)
                                                            }
                                                        })}
                                                    />
                                                    <Label htmlFor="collieValue" className="text-right">
                                                        x Collie
                                                    </Label>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="initial-company" className="text-right">
                                                Container Type
                                            </Label>
                                            <Select
                                                value={mutatedData?.bookingConfirmationDetail?.containerType}
                                                onValueChange={(value) =>
                                                    setMutatedData({
                                                        ...mutatedData, bookingConfirmationDetail: {
                                                            ...mutatedData.bookingConfirmationDetail,
                                                            containerType: value
                                                        }
                                                    })
                                                }
                                            >
                                                <SelectTrigger className="w-[180px]">
                                                    <SelectValue placeholder="Container Type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="GP - GENERAL PURPOSE">
                                                        GP (GENERAL PURPOSE)
                                                    </SelectItem>
                                                    <SelectItem value="HC - HIGH CUBE">HC (HIGH CUBE)</SelectItem>
                                                    <SelectItem value="RF - REFER">RF (REFER)</SelectItem>
                                                    <SelectItem value="FR - FLAT RACK">FR (FLAT RACK)</SelectItem>
                                                    <SelectItem value="OT - OPEN TOP">OT (OPEN TOP)</SelectItem>
                                                    <SelectItem value="GOH - GARMENT OF HANGER">
                                                        GOH (GARMENT ON HANGER)
                                                    </SelectItem>
                                                    <SelectItem value="ISO - ISOTANK">ISO (ISOTANK)</SelectItem>
                                                    <SelectItem value="NOR - NON OPERATING REFERER">
                                                        NOR (NON OPERATING REEFER)
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <div className="grid gap-y-2 grid-cols-2 gap-x-4 p-2">
                                        <div className="grid gap-y-2">
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <Label htmlFor="city" className="text-right">
                                                    Vessel
                                                </Label>
                                                <div className="col-span-3 flex gap-2">
                                                    <Input
                                                        id="vessel_name"
                                                        className="flex-1"
                                                        disabled
                                                        value={mutatedData?.bookingConfirmationDetail?.vessel?.vesselName}
                                                    />
                                                    <ModalTable
                                                        title="List Vessel"
                                                        loading={false}
                                                        trigger={":"}
                                                        open={vesselModal}
                                                        onOpenChange={setVesselModal}
                                                        columnDefs={vesselColumn}
                                                        rowData={vesselsData}
                                                        dataOnly
                                                        setRowSelection={setVesselSelected}

                                                        limit={vesselsPagination.limit}
                                                        setLimit={vesselsPagination.setLimit}
                                                        currentPage={vesselsPagination.currentPage}
                                                        totalData={vesselsPagination.totalData}
                                                        totalPages={vesselsPagination.totalPages}
                                                        setPage={vesselsPagination.setPage}
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <Label htmlFor="city" className="text-right">
                                                    Airline
                                                </Label>
                                                <div className="col-span-3 flex gap-2">
                                                    <Input
                                                        id="airline_name"
                                                        className="flex-1"
                                                        disabled
                                                        value={mutatedData?.bookingConfirmationDetail?.airline?.airlineName}
                                                    />
                                                    <ModalTable
                                                        title="List Airline"
                                                        loading={false}
                                                        trigger={":"}
                                                        open={airlineModal}
                                                        onOpenChange={setAirlineModal}
                                                        columnDefs={airlineColumn}
                                                        rowData={airlinesData}
                                                        dataOnly
                                                        setRowSelection={setAirlineSelected}

                                                        limit={airlinesPagination.limit}
                                                        setLimit={airlinesPagination.setLimit}
                                                        currentPage={airlinesPagination.currentPage}
                                                        totalData={airlinesPagination.totalData}
                                                        totalPages={airlinesPagination.totalPages}
                                                        setPage={airlinesPagination.setPage}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid gap-y-2">
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <Label htmlFor="voyage_no" className="text-right">
                                                    Voyage No
                                                </Label>
                                                <Input
                                                    id="voyage_no"
                                                    className="col-span-3"
                                                    value={mutatedData.bookingConfirmationDetail?.voyageNo}
                                                    onChange={(e) => {
                                                        setMutatedData({
                                                            ...mutatedData,
                                                            bookingConfirmationDetail: {
                                                                ...mutatedData.bookingConfirmationDetail,
                                                                voyageNo: e.target.value
                                                            }
                                                        })
                                                    }}
                                                />
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 items-center">
                                                <Label htmlFor="flight_no" className="text-right">
                                                    Flight No
                                                </Label>
                                                <Input
                                                    id="flight_no"
                                                    className="col-span-3"
                                                    value={mutatedData.bookingConfirmationDetail?.flightNo}
                                                    onChange={(e) => {
                                                        setMutatedData({
                                                            ...mutatedData,
                                                            bookingConfirmationDetail: {
                                                                ...mutatedData.bookingConfirmationDetail,
                                                                flightNo: e.target.value
                                                            }
                                                        })
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid gap-y-2 p-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="code" className="text-right">
                                                Stuffing Date <span className="text-red-500">*</span>
                                            </Label>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant={"outline"}
                                                        className={cn(
                                                            "justify-start text-left font-normal col-span-3",
                                                            !mutatedData.bookingConfirmationDetail?.stuffingDate && "text-muted-foreground"
                                                        )}
                                                    >
                                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                                        {mutatedData.bookingConfirmationDetail?.stuffingDate ? format(mutatedData.bookingConfirmationDetail?.stuffingDate, "yyyy-MM-dd") : <span>Pick a date</span>}
                                                    </Button>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={new Date(mutatedData.bookingConfirmationDetail?.stuffingDate)}
                                                        onSelect={(date: Date | undefined) => {
                                                            if (date) {
                                                                setMutatedData({
                                                                    ...mutatedData,
                                                                    bookingConfirmationDetail: {
                                                                        ...mutatedData.bookingConfirmationDetail,
                                                                        stuffingDate: format(date, 'yyyy-MM-dd'),
                                                                    }
                                                                });
                                                            }
                                                        }}
                                                        initialFocus
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="stuffing_place" className="text-right">
                                                Place of Stuffing <span className="text-red-500">*</span>
                                            </Label>
                                            <Input
                                                id="stuffing_place"
                                                className="col-span-3"
                                                value={mutatedData.bookingConfirmationDetail?.stuffingPlace}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationDetail: {
                                                            ...mutatedData.bookingConfirmationDetail,
                                                            stuffingPlace: e.target.value
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="stuffing_note" className="text-right">
                                                Stuffing Note
                                            </Label>
                                            <Textarea id="stuffing_note" className="col-span-3"
                                                value={mutatedData.bookingConfirmationDetail?.stuffingNote}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationDetail: {
                                                            ...mutatedData.bookingConfirmationDetail,
                                                            stuffingNote: e.target.value
                                                        }
                                                    })
                                                }} />
                                        </div>
                                    </div>
                                </div>

                                <div className="h-1 border-t border-gray-200 border-dashed"></div>

                                <div className="grid grid-cols-3">
                                    <div className="col-span-2 grid gap-y-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="int-name" className="text-right">
                                                Credit Term
                                            </Label>
                                            <RadioGroup
                                                className="col-span-3 flex gap-x-4 gap-y-3"
                                                value={mutatedData.bookingConfirmationDetail?.creditTerm}
                                                onValueChange={(e) => setMutatedData({
                                                    ...mutatedData, bookingConfirmationDetail: {
                                                        ...mutatedData.bookingConfirmationDetail,
                                                        creditTerm: e
                                                    }
                                                })}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value={'true'} id="option-one" />
                                                    <Label htmlFor="option-one">Yes</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="false" id="option-two" />
                                                    <Label htmlFor="option-two">No</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="remark" className="text-right">
                                                Remark
                                            </Label>
                                            <Textarea id="remark" className="col-span-3"
                                                value={mutatedData.bookingConfirmationDetail?.detailRemark}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationDetail: {
                                                            ...mutatedData.bookingConfirmationDetail,
                                                            detailRemark: e.target.value
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="cargo" className="grid gap-y-8 pb-6">
                                <div className="grid grid-cols-3">
                                    <div className="col-span-2 grid gap-y-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="markNumber" className="text-right">
                                                Marks Number
                                            </Label>
                                            <Input
                                                id="markNumber"
                                                className="col-span-3"
                                                value={mutatedData.bookingConfirmationCargo?.marksNumber}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationCargo: {
                                                            ...mutatedData.bookingConfirmationCargo,
                                                            marksNumber: e.target.value
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="cargoDescription" className="text-right">
                                                Cargo Description <span className="text-red-500">*</span>
                                            </Label>
                                            <Textarea
                                                id="cargoDescription"
                                                className="col-span-3"
                                                value={mutatedData.bookingConfirmationCargo?.cargoDescription}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationCargo: {
                                                            ...mutatedData.bookingConfirmationCargo,
                                                            cargoDescription: e.target.value
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="packageNumber" className="text-right">
                                                Number of Packages
                                            </Label>
                                            <Input
                                                id="packageNumber"
                                                className="col-span-3"
                                                value={mutatedData.bookingConfirmationCargo?.numberOfPackage}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationCargo: {
                                                            ...mutatedData.bookingConfirmationCargo,
                                                            numberOfPackage: e.target.value
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="initial-company" className="text-right">
                                                Packaging Type
                                            </Label>
                                            <Select
                                                value={mutatedData?.bookingConfirmationCargo?.packagingType}
                                                onValueChange={(value) =>
                                                    setMutatedData({
                                                        ...mutatedData, bookingConfirmationCargo: {
                                                            ...mutatedData.bookingConfirmationCargo,
                                                            packagingType: value
                                                        }
                                                    })
                                                }
                                            >
                                                <SelectTrigger className="w-[180px]">
                                                    <SelectValue placeholder="Packaging Type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {Object.entries(PackageType).map(([key, label]) => (
                                                        <SelectItem key={key} value={key}>
                                                            {label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="grossWeight" className="text-right">
                                                Gross Weight (KG) <span className="text-red-500">*</span>
                                            </Label>
                                            <Input
                                                id="grossWeight"
                                                className="col-span-3"
                                                value={mutatedData.bookingConfirmationCargo?.grossWeight}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationCargo: {
                                                            ...mutatedData.bookingConfirmationCargo,
                                                            grossWeight: parseInt(e.target.value)
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="volume" className="text-right">
                                                Volume (CBM) <span className="text-red-500">*</span>
                                            </Label>
                                            <Input
                                                id="volume"
                                                className="col-span-3"
                                                value={mutatedData.bookingConfirmationCargo?.volume}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationCargo: {
                                                            ...mutatedData.bookingConfirmationCargo,
                                                            volume: parseInt(e.target.value)
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="chargable" className="text-right">
                                                Chargable Weight / Volume
                                            </Label>
                                            <Input
                                                id="chargable"
                                                className="col-span-3"
                                                value={mutatedData.bookingConfirmationCargo?.chargable}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationCargo: {
                                                            ...mutatedData.bookingConfirmationCargo,
                                                            chargable: e.target.value
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="specialInstructiom" className="text-right">
                                                Special Instruction <span className="text-red-500">*</span>
                                            </Label>
                                            <Textarea id='specialInstructiom' className="col-span-3"
                                                value={mutatedData.bookingConfirmationCargo?.specialInstruction}
                                                onChange={(e) => {
                                                    setMutatedData({
                                                        ...mutatedData,
                                                        bookingConfirmationCargo: {
                                                            ...mutatedData.bookingConfirmationCargo,
                                                            specialInstruction: e.target.value
                                                        }
                                                    })
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="estimated" className="grid gap-y-8 pb-6">
                                <div className="grid grid-cols-11 gap-4">
                                    <div className="col-start-3 border rounded">
                                        <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                            Rate
                                        </h1>
                                        <div className="p-2 overflow-y-auto space-y-2">
                                            <Input
                                                id="int-name"
                                                className="col-span-3"
                                                disabled
                                                value={mutatedData.bookingConfirmationProfitloss?.kursRate}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-2 border rounded">
                                        <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                            Ratio Profit / Income
                                        </h1>
                                        <div className="p-2 overflow-y-auto space-y-2">
                                            <NumericFormat
                                                customInput={Input}
                                                value={(profit / margin) * 100 || 0}
                                                decimalScale={2}
                                                disabled
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-2 border rounded">
                                        <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                            Ratio Profit / Cost
                                        </h1>
                                        <div className="p-2 overflow-y-auto space-y-2">
                                            <NumericFormat
                                                customInput={Input}
                                                value={(profit / cost) * 100 || 0}
                                                decimalScale={2}
                                                disabled
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-4 border rounded">
                                        <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                            Total Estimated P/L
                                        </h1>
                                        <div className="flex justify-between">
                                            <div className="p-2 overflow-y-auto space-y-2 flex items-center gap-x-2">
                                                <Label htmlFor="initial-company" className="text-right">
                                                    USD
                                                </Label>
                                                <Input
                                                    id="int-name"
                                                    className={["col-span-3 font-semibold", profitUSD >= 0 ? "text-green-500" : "text-red-500"].join(" ")}
                                                    value={formatCurrencyUSD(profitUSD)}
                                                    disabled
                                                />
                                            </div>
                                            <div className="p-2 overflow-y-auto space-y-2 flex items-center gap-x-2">
                                                <Label htmlFor="initial-company" className="text-right">
                                                    IDR
                                                </Label>
                                                <Input
                                                    id="int-name"
                                                    className={["col-span-3 font-semibold", profitIDR >= 0 ? "text-green-500" : "text-red-500"].join(" ")}
                                                    value={formatCurrencyIDR(profitIDR)}
                                                    disabled
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-span-4 border rounded">
                                        <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                            Selling - Buying Rate (USD)
                                        </h1>
                                        <div className="p-2 space-y-2">
                                            <div className="grid grid-cols-4 gap-x-2">
                                                <Label htmlFor="initial-company" className="text-right whitespace-nowrap">
                                                    Buying Rate<span className="text-red-500">*</span>
                                                </Label>
                                                <Input
                                                    id="int-name"
                                                    className="col-span-3"
                                                    value={mutatedData.bookingConfirmationProfitloss?.buyingRate}
                                                    onChange={(e) => {
                                                        setBuyingRate(e.target.value)
                                                    }}
                                                />
                                            </div>
                                            <div className="grid grid-cols-4 gap-x-2">
                                                <Label htmlFor="initial-company" className="text-right whitespace-nowrap">
                                                    Selling Rate<span className="text-red-500">*</span>
                                                </Label>
                                                <Input
                                                    id="int-name"
                                                    className="col-span-3"
                                                    value={mutatedData.bookingConfirmationProfitloss?.sellingRate}
                                                    onChange={(e) => setSellingRate(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-4 border rounded">
                                    <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                        Income
                                    </h1>
                                    <div className="p-2 space-y-2">
                                        <Table
                                            columnDefs={incomeColumn}
                                            dataOnly
                                            loading={false}
                                            rowData={mutatedData.bookingConfirmationProfitloss?.incomeCost?.filter(data => data.transactionType === TransactionType.INCOME) || []}
                                            setRowSelection={setIncomeRowSelection}
                                        />
                                    </div>

                                    <div className="flex justify-between px-4 pb-2">
                                        <div className="flex gap-x-2">
                                            <Dialog open={incomeModal} onOpenChange={setIncomeModal}>
                                                <DialogTrigger asChild>
                                                    <Button
                                                        size={"sm"}
                                                        className="bg-green-500 hover:bg-green-600"
                                                        onClick={() => openAddIncomeModal(TransactionType.INCOME)}
                                                    >
                                                        Add
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className="min-w-[70vw]">
                                                    <div className="flex items-center justify-between">
                                                        <h1 className="text-2xl font-bold">
                                                            Profit Loss Detail - <span className="lowercase">{selectedIncomeCost.transactionType}</span>
                                                        </h1>
                                                    </div>
                                                    <div className="w-fit">
                                                        <SubHeader save={addItemIncome} close={closeIncomeModal} />
                                                    </div>
                                                    <table>
                                                        <tr>
                                                            <td className="border p-2">Type</td>
                                                            <td className="border p-2">
                                                                <Select
                                                                    value={selectedIncomeCost?.customerType}
                                                                    onValueChange={(value) => {
                                                                        if (value == 'Customer') {
                                                                            setSelectedIncomeCost({
                                                                                ...selectedIncomeCost,
                                                                                customerType: value,
                                                                                customer: mutatedData?.customer,
                                                                            });
                                                                        } else if (value == 'Agent') {
                                                                            setSelectedIncomeCost({
                                                                                ...selectedIncomeCost,
                                                                                customerType: value,
                                                                                customer: mutatedData?.bookingConfirmationDetail?.agent,
                                                                            });
                                                                        } else if (value == 'EMKL') {
                                                                            setSelectedIncomeCost({
                                                                                ...selectedIncomeCost,
                                                                                customerType: value,
                                                                                customer: mutatedData?.bookingConfirmationDetail?.emkl,
                                                                            });
                                                                        } else {
                                                                            setSelectedIncomeCost(
                                                                                {
                                                                                    ...selectedIncomeCost,
                                                                                    customerType: value,
                                                                                    customer: new DataContact(),
                                                                                }
                                                                            )

                                                                        }
                                                                    }
                                                                    }
                                                                >
                                                                    <SelectTrigger className="w-[180px]">
                                                                        <SelectValue />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        {Object.entries(CustomerType).map(([key, label]) => (
                                                                            <SelectItem key={key} value={label}>
                                                                                {label}
                                                                            </SelectItem>
                                                                        ))}
                                                                    </SelectContent>
                                                                </Select>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="border p-2">
                                                                Customer / Vendor Name
                                                            </td>
                                                            <td className="border p-2">
                                                                <div className="flex gap-2">
                                                                    <Input
                                                                        id="continent_code"
                                                                        className="w-16"
                                                                        disabled
                                                                        value={selectedIncomeCost?.customer?.id}
                                                                    />
                                                                    <ModalTable
                                                                        title="List Customer"
                                                                        loading={false}
                                                                        trigger={":"}
                                                                        open={customerIncomeModal}
                                                                        onOpenChange={(open) => {
                                                                            setCustomPagination({ searchByContactType: selectedIncomeCost?.customerType === "Customer" ? 'Agent, Shipper, Consignee' : selectedIncomeCost?.customerType })
                                                                            contactsPagination.getList({ limit: 10, page: 1, searchByContactType: selectedIncomeCost?.customerType === "Customer" ? 'Agent, Shipper, Consignee' : selectedIncomeCost?.customerType })
                                                                            setCustomerIncomeModal(open);
                                                                        }}
                                                                        columnDefs={contactColumn}
                                                                        rowData={contactsData}
                                                                        dataOnly
                                                                        setRowSelection={setCustomerIncomeSelected}
                                                                        contentClassName="min-w-[50vw]"

                                                                        limit={contactsPagination.limit}
                                                                        setLimit={contactsPagination.setLimit}
                                                                        currentPage={contactsPagination.currentPage}
                                                                        totalData={contactsPagination.totalData}
                                                                        totalPages={contactsPagination.totalPages}
                                                                        setPage={contactsPagination.setPage}
                                                                    />
                                                                    <Input
                                                                        id="continent_name"
                                                                        className="flex-1"
                                                                        disabled
                                                                        value={selectedIncomeCost?.customer?.name}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="border p-2">Account</td>
                                                            <td className="border p-2">
                                                                <div className="flex gap-2">
                                                                    <Input
                                                                        id="account_code"
                                                                        className="w-16"
                                                                        disabled
                                                                        value={selectedIncomeCost?.account?.code}
                                                                    />
                                                                    <ModalTable
                                                                        title="List Account"
                                                                        loading={false}
                                                                        trigger={":"}
                                                                        open={accountModal}
                                                                        onOpenChange={setAccountModal}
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
                                                                    />
                                                                    <Input
                                                                        id="account_name"
                                                                        className="flex-1"
                                                                        disabled
                                                                        value={selectedIncomeCost?.account?.accountName}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="border p-2">Description</td>
                                                            <td className="border p-2">
                                                                <Textarea
                                                                    id="continent_code"
                                                                    className="w-full"
                                                                    value={selectedIncomeCost?.description}
                                                                    onChange={(e) =>
                                                                        setSelectedIncomeCost({
                                                                            ...selectedIncomeCost,
                                                                            description: e.target.value,
                                                                        })
                                                                    }
                                                                />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="border p-2">Currency</td>
                                                            <td className="border p-2">
                                                                <div className="flex gap-x-4">
                                                                    <RadioGroup
                                                                        className="col-span-3 flex gap-x-4 gap-y-3"
                                                                        value={selectedIncomeCost?.kursType}
                                                                        onValueChange={(e) =>
                                                                            setSelectedIncomeCost({
                                                                                ...selectedIncomeCost,
                                                                                kursType: e as KursType,
                                                                            })
                                                                        }
                                                                    >
                                                                        {Object.entries(KursType).map(([key, label]) => (
                                                                            <div key={key} className="flex items-center space-x-2">
                                                                                <RadioGroupItem
                                                                                    value={key}
                                                                                    id={key}
                                                                                />
                                                                                <Label htmlFor={key}>{label}</Label>
                                                                            </div>
                                                                        ))}
                                                                    </RadioGroup>

                                                                    <div className="flex items-center space-x-2 border p-2">
                                                                        <Checkbox
                                                                            id="costToCost"
                                                                            checked={selectedIncomeCost?.costToCost}
                                                                            onCheckedChange={(e) =>
                                                                                setSelectedIncomeCost({
                                                                                    ...selectedIncomeCost,
                                                                                    costToCost: e === true,
                                                                                })
                                                                            }
                                                                        />
                                                                        <label
                                                                            htmlFor="costToCost"
                                                                            className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                        >
                                                                            Cost to Cost
                                                                        </label>
                                                                    </div>

                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label
                                                                                htmlFor="initial-company"
                                                                                className="text-right"
                                                                            >
                                                                                Original USD
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                disabled
                                                                                defaultValue={formatCurrencyIDR(parseFloat(mutatedData.bookingConfirmationProfitloss?.kursRate?.toString())) || 0}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="col-span-4 border rounded">
                                                                        <div className="p-2 overflow-y-auto space-y-2">
                                                                            <Label
                                                                                htmlFor="initial-company"
                                                                                className="text-right"
                                                                            >
                                                                                Original Rate
                                                                            </Label>
                                                                            <Input
                                                                                id="int-name"
                                                                                className="col-span-3"
                                                                                disabled
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="border p-2">Quantity Unit</td>
                                                            <td className="border p-2">
                                                                <div className="flex justify-between">
                                                                    <NumericFormat
                                                                        value={selectedIncomeCost?.quantity}
                                                                        customInput={Input}
                                                                        className="w-64"
                                                                        thousandSeparator
                                                                        onValueChange={(values: any, sourceInfo) => {
                                                                            setQuantity(values.value)
                                                                        }}
                                                                    />

                                                                    <div className="flex items-center gap-x-2 p-2 border">
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="plus" />
                                                                            <label
                                                                                htmlFor="plus"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                +
                                                                            </label>
                                                                        </div>
                                                                        <div className="flex items-center gap-x-2">
                                                                            <Checkbox id="minus" />
                                                                            <label
                                                                                htmlFor="minus"
                                                                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                            >
                                                                                -
                                                                            </label>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="border p-2">Per Unit Cost</td>
                                                            <td className="border p-2">
                                                                <div className="flex justify-between">
                                                                    <NumericFormat
                                                                        value={selectedIncomeCost?.perUnitCost}
                                                                        customInput={Input}
                                                                        className="w-64"
                                                                        thousandSeparator
                                                                        onValueChange={(values: any, sourceInfo) => {
                                                                            setUnitCost(values.value)
                                                                        }}
                                                                        prefix={selectedIncomeCost?.kursType === 'IDR' ? "Rp " : "$ "}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="border p-2">Amount</td>

                                                            <td className="border p-2">
                                                                <div className="flex justify-between">
                                                                    <NumericFormat
                                                                        value={selectedIncomeCost?.totalAmount}
                                                                        customInput={Input}
                                                                        thousandSeparator
                                                                        disabled
                                                                        prefix={selectedIncomeCost?.kursType === 'IDR' ? "Rp " : "$ "}
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </DialogContent>
                                            </Dialog>
                                            <Button
                                                size={"sm"}
                                                className="bg-green-500 hover:bg-green-600"
                                                onClick={() => {
                                                    setIncomeModal(true)
                                                }}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                size={"sm"}
                                                className="bg-green-500 hover:bg-green-600"
                                                onClick={removeIncomeData}
                                            >
                                                Delete
                                            </Button>
                                        </div>

                                        <div className="flex gap-x-2">
                                            <div className="col-start-3 border rounded">
                                                <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                                    Total Income USD
                                                </h1>
                                                <div className="p-2 overflow-y-auto space-y-2">
                                                    <Input
                                                        id="int-name"
                                                        className="col-span-3"
                                                        disabled
                                                        value={
                                                            mutatedData.bookingConfirmationProfitloss?.incomeCost && mutatedData.bookingConfirmationProfitloss?.incomeCost.length > 0 ?
                                                                formatCurrencyUSD(mutatedData.bookingConfirmationProfitloss?.incomeCost?.reduce((prev, curr) => curr.transactionType == TransactionType.INCOME && !curr.costToCost ? prev + curr.convertedUSD : prev, 0) ?? 0) :
                                                                0
                                                        }
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-start-3 border rounded">
                                                <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                                    Total Income IDR
                                                </h1>
                                                <div className="p-2 overflow-y-auto space-y-2">
                                                    <Input
                                                        id="int-name"
                                                        className="col-span-3"
                                                        disabled
                                                        value={
                                                            mutatedData.bookingConfirmationProfitloss?.incomeCost && mutatedData.bookingConfirmationProfitloss?.incomeCost.length > 0 ?
                                                                formatCurrencyIDR(mutatedData.bookingConfirmationProfitloss?.incomeCost.reduce((prev, curr) => curr.transactionType == TransactionType.INCOME && !curr.costToCost ? prev + curr.convertedIDR : prev, 0)) :
                                                                0
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-4 border rounded">
                                    <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                        Cost
                                    </h1>
                                    <div className="p-2 space-y-2">
                                        <Table
                                            columnDefs={incomeColumn}
                                            dataOnly
                                            loading={false}
                                            rowData={mutatedData.bookingConfirmationProfitloss?.incomeCost?.filter(data => data.transactionType === TransactionType.COST) || []}
                                            setRowSelection={setIncomeRowSelection}
                                        />
                                    </div>

                                    <div className="flex justify-between px-4 pb-2">
                                        <div className="flex gap-x-2">
                                            <Button
                                                size={"sm"}
                                                className="bg-green-500 hover:bg-green-600"
                                                onClick={() => openAddIncomeModal(TransactionType.COST)}
                                            >
                                                Add
                                            </Button>
                                            <Button
                                                size={"sm"}
                                                className="bg-green-500 hover:bg-green-600"
                                                onClick={() => {
                                                    setIncomeModal(true)
                                                }}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                size={"sm"}
                                                className="bg-green-500 hover:bg-green-600"
                                                onClick={removeIncomeData}
                                            >
                                                Delete
                                            </Button>
                                        </div>

                                        <div className="flex gap-x-2">
                                            <div className="col-start-3 border rounded">
                                                <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                                    Total Cost USD
                                                </h1>
                                                <div className="p-2 overflow-y-auto space-y-2">
                                                    <Input
                                                        id="int-name"
                                                        className="col-span-3"
                                                        disabled
                                                        value={mutatedData.bookingConfirmationProfitloss?.incomeCost && mutatedData.bookingConfirmationProfitloss?.incomeCost.length > 0 ?
                                                            formatCurrencyUSD(mutatedData.bookingConfirmationProfitloss?.incomeCost.reduce((prev, curr) => curr.transactionType == TransactionType.COST && !curr.costToCost ? prev + curr.convertedUSD : prev, 0)) :
                                                            0
                                                        }
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-start-3 border rounded">
                                                <h1 className="py-1 text-center bg-blue-50 text-blue-500 font-semibold">
                                                    Total Cost IDR
                                                </h1>
                                                <div className="p-2 overflow-y-auto space-y-2">
                                                    <Input
                                                        id="int-name"
                                                        className="col-span-3"
                                                        disabled
                                                        value={mutatedData.bookingConfirmationProfitloss?.incomeCost && mutatedData.bookingConfirmationProfitloss?.incomeCost.length > 0 ?
                                                            formatCurrencyIDR(mutatedData.bookingConfirmationProfitloss?.incomeCost.reduce((prev, curr) => curr.transactionType == TransactionType.COST && !curr.costToCost ? prev + curr.convertedIDR : prev, 0)) :
                                                            0
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default function BookingConfirmationPage() {
    const store = useStore();
    // const { data: dataStore, loading, error, errorData } = store;
    const { data: dataStore, pagination, loadData } = useStoreData(useStore());

    const [columnDefs, setColumnDefs] = useState<ColDef[]>([
        {
            field: "isDeleted",
            headerName: "del",
            width: 100,
        },
        { field: "approvalStatus", headerName: "BC Sts", cellStyle: { textAlign: "center" } },
        { field: "bookingNumber", headerName: "BC Number", cellStyle: { textAlign: "center" } },
        { field: "bookingDate", headerName: "Booking Date" },
        { field: "job.jobName", headerName: "Job" },
        { field: "airlineName", headerName: "Shipment" },
        { field: "bookingConfirmationCargo.volume", headerName: "Volume" },
        { field: "customer.name", headerName: "Customer Name" },
        { field: "bookingConfirmationDetail.receipt.name", headerName: "Receipt Place" },
        { field: "bookingConfirmationDetail.delivery.name", headerName: "Delivery Place" },
        { field: "approvalDate", headerName: "Approval Date" },
        { field: "marketingUser.name", headerName: "MKT Name" },
        {
            field: "createdAt",
            headerName: "Entry Date",
            valueFormatter: (p) => dateFormat(p.value),
        },
        { field: "createdBy", headerName: "Created By" },
        { field: "airlineName", headerName: "Shipment No" },
        {
            field: "updatedAt",
            headerName: "Modified Date",
            valueFormatter: (p) => dateFormat(p.value),
        },
        { field: "updatedBy", headerName: "Modified By" },
        { field: "approvedBy", headerName: "Approved By" },
        { field: "refShipper", headerName: "Ref SI Shipper" },
        { field: "approvalCredit", headerName: "Approval Credit" },
    ]);
    const [bookingConfirmationColumn, setBookingConfirmationColumn] = useState<
        ColDef[]
    >([
        { field: "airlineCode", headerName: "Booking No" },
        { field: "airlineName", headerName: "Booking Date" },
        { field: "airlineName", headerName: "Customer Name" },
        { field: "airlineName", headerName: "PIC" },
        { field: "airlineName", headerName: "Receipt Place" },
        { field: "airlineName", headerName: "Delivery Place" },
    ]);

    const [selectedData, setSelectedData] = useState<Data>();
    const [modalType, setModalType] = useState("");
    const closeModal = () => {
        setModalType("");
    };

    const { toast } = useToast()
    const handleSaveModal = async (data: any) => {
        if (modalType === "edit") {
            await store.update(data);
        } else {
            await store.create(data);
        }

        if (!pagination.error) {
            closeModal();
            setSelectedData(new Data());
        }
    };
    useEffect(() => {
        if (pagination.error) {
            const errorMessage = pagination.errorData.result.map((error: any) => {
                return error.messages.map((message: string) => {
                    return message
                })
            });
            toast({
                variant: "destructive",
                title: "Uh oh! Something went wrong.",
                description: (
                    <ul className="list-disc list-inside">
                        {errorMessage.flat().map((message: string, index: number) => (
                            <li key={index}>{message}</li>
                        ))}
                    </ul>
                ),
            })
        }
    }, [pagination.error])
    const handleDelete = () => {
        if (selectedData?.id) {
            store.delete(selectedData.id);
            closeModal();
            setSelectedData(new Data());
        }
    };
    useEffect(() => {
        if (modalType === "create") {
            setSelectedData(new Data());
        }
    }, [modalType]);
    const [approveModal, setApproveModal] = useState(false)
    const [PostponedModal, setPostponedModal] = useState(false)
    const [remark, setRemark] = useState("")
    const aproveBookingConfirmation = async (approvalStatus: string) => {
        const payload = {
            approvalStatus,
            approvalRemark: remark
        }

        await putData<any>(
            `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/booking-confirmations/approval/${selectedData?.id}`,
            payload,
        );
        setApproveModal(false)
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="mb-2 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Booking Confirmation</h1>
            </div>
            <div>
                <Table
                    loading={pagination.loading}
                    rowData={dataStore}
                    columnDefs={columnDefs}
                    setModalType={setModalType}
                    reload={loadData}
                    setRowSelection={setSelectedData}
                    additionalButton={
                        <>
                            <Dialog open={approveModal} onOpenChange={setApproveModal}>
                                <DialogTrigger asChild>
                                    <Button
                                        variant={"ghost"}
                                        size={"sm"}
                                        className="hover:bg-gray-200"
                                        onClick={() => setApproveModal(true)}
                                    >
                                        <FaCheck className="mr-2 h-4 w-4" /> Approval
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="min-w-[70vw]">
                                    <div className="flex items-center justify-between">
                                        <h1 className="text-2xl font-bold">
                                            Approve Booking Confirmation
                                        </h1>
                                    </div>
                                    <div className="w-fit">
                                        <SubHeader save={() => aproveBookingConfirmation('APPROVED')} close={() => setApproveModal(false)} />
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="code" className="text-right">
                                            Aproval Remark
                                        </Label>
                                        <Input
                                            id="code"
                                            className="col-span-3"
                                            value={remark}
                                            onChange={(e) => setRemark(e.target.value)}
                                        />
                                    </div>
                                </DialogContent>
                            </Dialog>
                            <Dialog open={PostponedModal} onOpenChange={setPostponedModal}>
                                <DialogTrigger asChild>
                                    <Button
                                        variant={"ghost"}
                                        size={"sm"}
                                        className="hover:bg-gray-200"
                                        onClick={() => setPostponedModal(true)}
                                    >
                                        <MdBlock className="mr-2 h-4 w-4" /> Postponed
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="min-w-[70vw]">
                                    <div className="flex items-center justify-between">
                                        <h1 className="text-2xl font-bold">
                                            Postponed Booking Confirmation
                                        </h1>
                                    </div>
                                    <div className="w-fit">
                                        <SubHeader save={() => aproveBookingConfirmation('POSTPONED')} close={() => setApproveModal(false)} />
                                    </div>
                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label htmlFor="code" className="text-right">
                                            Aproval Remark
                                        </Label>
                                        <Input
                                            id="code"
                                            className="col-span-3"
                                            value={remark}
                                            onChange={(e) => setRemark(e.target.value)}
                                        />
                                    </div>
                                </DialogContent>
                            </Dialog>
                            <Dialog>
                                <DialogTrigger>
                                    <Button
                                        variant={"ghost"}
                                        size={"sm"}
                                        className="hover:bg-gray-200"
                                    >
                                        <FaRegCopy className="mr-2 h-4 w-4" /> Copy BC
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="min-w-[60vw]">
                                    <div className="mb-2 flex items-center justify-between">
                                        <h1 className="text-2xl font-bold">List Customer</h1>
                                    </div>
                                    <div className="grid gap-y-2">
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="initial-company" className="text-right">
                                                Job Type
                                            </Label>
                                            <Select>
                                                <SelectTrigger className="w-[180px]">
                                                    <SelectValue placeholder="User Type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="light">Sea Export</SelectItem>
                                                    <SelectItem value="light">Sea Import</SelectItem>
                                                    <SelectItem value="light">Air Export</SelectItem>
                                                    <SelectItem value="light">Air Import</SelectItem>
                                                    <SelectItem value="light">PPJK Sea Export</SelectItem>
                                                    <SelectItem value="light">PPJK Sea Import</SelectItem>
                                                    <SelectItem value="light">PPJK Air Export</SelectItem>
                                                    <SelectItem value="light">Domestic</SelectItem>
                                                    <SelectItem value="light">Trucking</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Booking Confirmation No.
                                            </Label>
                                            <div className="col-span-3 flex gap-2">
                                                <Input id="continent_code" disabled />
                                                <Dialog>
                                                    <DialogTrigger>
                                                        <Button variant={"outline"}>:</Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <div className="mb-2 flex items-center justify-between">
                                                            <h1 className="text-2xl font-bold">
                                                                List Booking Confirmation
                                                            </h1>
                                                        </div>
                                                        <Table
                                                            columnDefs={bookingConfirmationColumn}
                                                            dataOnly
                                                        />
                                                    </DialogContent>
                                                </Dialog>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Booking Date
                                            </Label>
                                            <Input
                                                id="continent_code"
                                                className="col-span-3"
                                                disabled
                                            />
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Customer Name
                                            </Label>
                                            <Input
                                                id="continent_code"
                                                className="col-span-3"
                                                disabled
                                            />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                PIC Name
                                            </Label>
                                            <Input
                                                id="continent_code"
                                                className="col-span-3"
                                                disabled
                                            />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Receipt Place
                                            </Label>
                                            <Input
                                                id="continent_code"
                                                className="col-span-3"
                                                disabled
                                            />
                                        </div>
                                        <div className="grid grid-cols-4 gap-4 items-center">
                                            <Label htmlFor="city" className="text-right">
                                                Delivery Place
                                            </Label>
                                            <Input
                                                id="continent_code"
                                                className="col-span-3"
                                                disabled
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 items-center">
                                        <Label
                                            htmlFor="int-name"
                                            className="flex gap-x-2 items-center justify-end"
                                        >
                                            Copy All Data
                                            <TooltipProvider>
                                                <Tooltip>
                                                    <TooltipTrigger>
                                                        <BsFillQuestionCircleFill />
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p className="w-64 text-center">
                                                            If you choose Yes. then ALL data will be copied
                                                            including Cargo and Profit Loss
                                                        </p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </Label>
                                        <RadioGroup
                                            defaultValue="option-one"
                                            className="col-span-3 flex gap-x-4 gap-y-3"
                                        >
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-one" id="option-one" />
                                                <Label htmlFor="option-one">Yes</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="option-two" id="option-two" />
                                                <Label htmlFor="option-two">No</Label>
                                            </div>
                                        </RadioGroup>
                                    </div>

                                    <div className="flex justify-end gap-x-2">
                                        <Button type="submit" variant={"outline"}>
                                            Ok
                                        </Button>
                                        <Button type="submit" variant={"outline"}>
                                            Cancel
                                        </Button>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </>
                    }

                    limit={pagination.limit}
                    setLimit={pagination.setLimit}
                    currentPage={pagination.currentPage}
                    totalData={pagination.totalData}
                    totalPages={pagination.totalPages}
                    setPage={pagination.setPage}
                />
            </div>
            <ModalCreate
                open={
                    modalType === "create" ||
                    (modalType === "edit" &&
                        selectedData?.id != null &&
                        "id" in selectedData)
                }
                close={closeModal}
                save={handleSaveModal}
                data={selectedData}
            />
            <ModalConfirmation
                open={
                    modalType === "delete" &&
                    selectedData?.id != null &&
                    "id" in selectedData
                }
                close={closeModal}
                save={handleDelete}
            />
            <ModalNotification
                open={
                    (modalType === "delete" || modalType === "edit") &&
                    selectedData?.id == null
                }
                close={closeModal}
                save={handleDelete}
            />
            <Toaster />
            {/* {error && <Alert variant="destructive" className="z-[9999] bg-white w-fit">
                <ExclamationTriangleIcon className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                    {
                        errorData.result.map((error: any, index: number) => {
                            return (
                                <p key={error.property}>
                                    {error.messages[0]}
                                </p>
                            )
                        })
                    }
                </AlertDescription>
            </Alert>} */}
        </div >
    );
}
