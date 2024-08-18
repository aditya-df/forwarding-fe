"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { SizeColumnsToFitGridStrategy } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

import { Button } from '@/components/ui/button'
import { ArchiveIcon, FileTextIcon, Pencil1Icon, PlusIcon, ReloadIcon, TrashIcon } from "@radix-ui/react-icons"
import { SlMagnifier } from "react-icons/sl";

import ModalSubHeader, { SubHeaderProps } from "../widget/modal/subHeader";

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
}

const TableComponent: React.FC<TableComponentProps> = (props) => {
    const {
        rowData,
        columnDefs,
        loading,
        dataOnly = false,
        setRowSelection,
        additionalButton,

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
        console.log(selectedRows)
        if (setRowSelection)
            setRowSelection(selectedRows.length === 1 ? selectedRows[0] : null);
    }, []);

    const isRowSelectable = (rowNode: any) => 'isDeleted' in rowNode.data ? !rowNode.data.isDeleted : true
    const getRowStyle = (params: any) => {
        if (params.data.isDeleted) {
            return { background: '#eee' };
        }
    };
    return (
        <div
            className={
                "ag-theme-quartz"
            }
            style={{ height: 500 }}
        >
            {!dataOnly && <div className="flex justify-between py-1 px-2 bg-gray-100 border">
                <div className="flex gap-x-2 ">
                    <ModalSubHeader
                        {...subHeaderProps}
                    />
                    {additionalButton}
                </div>

                {rightSection}
            </div>}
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
                paginationPageSize={10}
                paginationPageSizeSelector={[10, 25, 50]}
                onSelectionChanged={onSelectionChanged}
            />
        </div>
    );
};

export default TableComponent