import { DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Cross2Icon, FilePlusIcon, Pencil1Icon, PlusIcon, ReloadIcon, TrashIcon } from '@radix-ui/react-icons';
import { IoIosFolderOpen, IoMdPrint } from "react-icons/io";
import { FaCheck } from "react-icons/fa";
import { SlMagnifier } from "react-icons/sl";
import { BsFileExcelFill, BsPrinter } from "react-icons/bs";
import { MdOutlineViewDay } from "react-icons/md";

export class SubHeaderProps {
    save?: () => void
    add?: () => void
    select?: (data: any) => void
    close?: () => void
    print?: () => void
    approval?: () => void
    addNew?: () => void
    find?: () => void
    edit?: () => void
    reload?: () => void;
    exportData?: () => void;
    report?: () => void;
    reportExcel?: () => void;
    approvalByAccMgr?: () => void;
    openApprovalByAccMgr?: () => void;
    approvalGeneralPR?: () => void;
    approvalMKT?: () => void;
    viewOnly?: () => void;
    setModalType?: (type: string) => void;
    customButton?: React.ReactNode;
}
export default function subHeader({
    save,
    select,
    close,
    print,
    approval,
    addNew,
    find,
    add,
    edit,
    reload,
    exportData,
    setModalType,
    report,
    reportExcel,
    approvalByAccMgr,
    openApprovalByAccMgr,
    approvalGeneralPR,
    approvalMKT,
    viewOnly,
    customButton,
}: SubHeaderProps) {
    return (
        <>
            {
                reload && <Button onClick={() => reload()} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <ReloadIcon className="mr-2 h-4 w-4" />Reload Data
                </Button>
            }
            {
                !add && setModalType && <Button onClick={() => setModalType('create')} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <PlusIcon className="mr-2 h-4 w-4" />Add New
                </Button>
            }
            {
                add && <Button onClick={add} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <Pencil1Icon className="mr-2 h-4 w-4" />Add New
                </Button>
            }
            {
                !edit && setModalType && <Button onClick={() => setModalType('edit')} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <Pencil1Icon className="mr-2 h-4 w-4" />Edit Data
                </Button>
            }
            {
                edit && <Button onClick={edit} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <Pencil1Icon className="mr-2 h-4 w-4" />Edit Data
                </Button>
            }
            {
                setModalType && <Button onClick={() => setModalType('delete')} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <TrashIcon className="mr-2 h-4 w-4" />Delete
                </Button>
            }
            {
                save &&
                <Button onClick={save} variant={'ghost'} size={'sm'} type='submit' className='hover:bg-gray-200'>
                    <FilePlusIcon className="mr-2 h-4 w-4" />Save
                </Button>
            }
            {
                select &&
                <Button onClick={select} variant={'ghost'} size={'sm'} type='submit' className='hover:bg-gray-200'>
                    <FilePlusIcon className="mr-2 h-4 w-4" />Select
                </Button>
            }
            {
                print && <Button onClick={print} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <IoMdPrint className="mr-2 h-4 w-4" />Print
                </Button>
            }
            {
                exportData && <Button onClick={exportData} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <IoMdPrint className="mr-2 h-4 w-4" />Print
                </Button>
            }
            {
                approval && <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <FaCheck className="mr-2 h-4 w-4" />Approval
                </Button>
            }
            {
                addNew &&
                <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <Cross2Icon className="mr-2 h-4 w-4" />Add New
                </Button>
            }
            {
                find &&
                <Button onClick={find} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <SlMagnifier className="mr-2 h-4 w-4" />Find
                </Button>
            }
            {
                report &&
                <Button onClick={report} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <BsPrinter className="mr-2 h-4 w-4" />Report
                </Button>
            }
            {
                reportExcel &&
                <Button onClick={reportExcel} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <BsFileExcelFill className="mr-2 h-4 w-4" />Report Excel
                </Button>
            }
            {
                close &&
                <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <Cross2Icon className="mr-2 h-4 w-4" />Back
                </Button>
            }
            {
                viewOnly &&
                <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <MdOutlineViewDay className="mr-2 h-4 w-4" />View Only
                </Button>
            }
            {
                approvalByAccMgr && <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <FaCheck className="mr-2 h-4 w-4" />Approval By Acc Mgr
                </Button>
            }
            {
                openApprovalByAccMgr && <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <IoIosFolderOpen className="mr-2 h-4 w-4" />Open Approval By Acc Mgr
                </Button>
            }
            {
                approvalGeneralPR && <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <FaCheck className="mr-2 h-4 w-4" />Approve General PR
                </Button>
            }
            {
                approvalMKT && <Button onClick={close} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <FaCheck className="mr-2 h-4 w-4" />Approve MKT
                </Button>
            }
            {
                customButton && customButton
            }
        </>
    )
}