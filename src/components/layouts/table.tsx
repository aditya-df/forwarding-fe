"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { FilterChangedEvent, PaginationChangedEvent, SizeColumnsToFitGridStrategy } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

import { Button } from '@/components/ui/button'
import { ArchiveIcon, FileTextIcon, Pencil1Icon, PlusIcon, ReloadIcon, TrashIcon } from "@radix-ui/react-icons"
import { SlMagnifier } from "react-icons/sl";

import ModalSubHeader, { SubHeaderProps } from "../widget/modal/subHeader";
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight, MdOutlineKeyboardDoubleArrowLeft, MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

export class TableComponentProps extends SubHeaderProps {
    rowData?: any;
    columnDefs!: any;
    loading?: boolean;

    setModalType?: (type: string) => void;
    exportData?: () => void;

    setRowSelection?: (row: any) => void;

    dataOnly?: boolean;
    additionalButton?: React.ReactNode;
    rightSection?: React.ReactNode;

    limit?: number = 10;
    setLimit?: (limit: number) => void;

    currentPage?: number;
    totalPages?: number;
    totalData?: number;
    setPage?: (page: number) => void;
}

const TableComponent: React.FC<TableComponentProps> = (props) => {
    const {
        rowData,
        columnDefs,
        loading,
        dataOnly = false,
        setRowSelection,
        additionalButton,
        limit = 10,
        setLimit,

        currentPage,
        totalPages,
        totalData,
        setPage,

        rightSection,

        ...subHeaderProps
    } = props;
    const defaultColDef = useMemo(() => {
        return {
            filter: "agTextColumnFilter",
            floatingFilter: true,
        };
    }, []);

    const autoSizeStrategy: SizeColumnsToFitGridStrategy = {
        type: "fitGridWidth",
        defaultMinWidth: 100,
    };

    const gridRef = useRef<AgGridReact>(null);
    const onSelectionChanged = useCallback(() => {
        const selectedRows = gridRef.current!.api.getSelectedRows();
        if (setRowSelection)
            setRowSelection(selectedRows.length === 1 ? selectedRows[0] : null);
    }, []);

    const isRowSelectable = (rowNode: any) => 'isDeleted' in rowNode.data ? !rowNode.data.isDeleted : true
    const getRowStyle = (params: any) => {
        if (params.data.isDeleted) {
            return { background: '#eee' };
        }
    };

    const onFilterChanged = useCallback((e: FilterChangedEvent) => {
        // console.log("onFilterChanged", e);
        // console.log(
        //     "gridRef.current!.api.getFilterModel() =>",
        //     e.api.getFilterModel(),
        // );
        const filter = {
            [e.columns[0].getColId()]: e.api.getFilterModel()[e.columns[0].getColId()].filter,
        }
        console.log(filter)
    }, []);

    return (
        <div>
            {!dataOnly && <div className="flex justify-between py-1 px-2 bg-gray-100 border">
                <div className="flex gap-x-2 ">
                    <ModalSubHeader
                        {...subHeaderProps}
                    />
                    {additionalButton}
                </div>

                {rightSection}
            </div>}

            <div
                className={
                    "ag-theme-quartz"
                }
                style={{ height: 500 }}
            >

                <AgGridReact
                    ref={gridRef}
                    loading={loading}
                    rowData={rowData}
                    columnDefs={columnDefs}
                    autoSizeStrategy={autoSizeStrategy}
                    defaultColDef={defaultColDef}
                    rowSelection="single"
                    isRowSelectable={isRowSelectable}
                    getRowStyle={getRowStyle}
                    pagination={dataOnly ? false : true}
                    onSelectionChanged={onSelectionChanged}
                    onFilterChanged={onFilterChanged}
                    suppressPaginationPanel
                />
            </div>

            {currentPage && totalPages && totalData ?
                (
                    <div className="py-1 px-4 bg-slate-50 flex justify-end items-center gap-x-4 border border-gray-300 rounded-b flex-wrap">
                        <div className="flex gap-x-2 items-center">
                            <p className="whitespace-nowrap">Page Size:</p>
                            <Select
                                value={limit?.toString()}
                                onValueChange={(value) =>
                                    setLimit?.(Number(value))
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {
                                        [1, 2, 10, 25, 50].map((item, index) => (
                                            <SelectItem key={index} value={item.toString()}>{item}</SelectItem>
                                        ))
                                    }
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex gap-x-1 items-center">
                            <b>{currentPage > 1 ? (currentPage - 1) * limit + 1 : 1}</b>
                            <p>to</p>
                            <b>{currentPage < totalPages ? currentPage * limit : totalData}</b>
                            <p>of</p>
                            <b>{totalData}</b>
                        </div>
                        <div className="flex gap-x-1 items-center">
                            <Button
                                variant="ghost"
                                size="icon"
                                disabled={currentPage === 1}
                                onClick={() => setPage?.(1)}
                            >
                                <MdOutlineKeyboardDoubleArrowLeft className="h-4 aspect-square" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                disabled={currentPage === 1}
                                onClick={() => setPage?.(currentPage > 1 ? currentPage - 1 : 1)}
                            >
                                <MdOutlineKeyboardArrowLeft className="h-4 aspect-square" />
                            </Button>
                            <p>Page {currentPage} of {totalPages}</p>
                            <Button
                                variant="ghost"
                                size="icon"
                                disabled={currentPage === totalPages}
                                onClick={() => setPage?.(currentPage < totalPages ? currentPage + 1 : totalPages ?? currentPage)}
                            >
                                <MdOutlineKeyboardArrowRight className="h-4 aspect-square" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                disabled={currentPage === totalPages}
                                onClick={() => setPage?.(totalPages ?? currentPage)}
                            >
                                <MdOutlineKeyboardDoubleArrowRight className="h-4 aspect-square" />
                            </Button>
                        </div>
                    </div>
                ) : null
            }
        </div>
    );
};

export default TableComponent