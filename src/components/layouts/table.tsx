"use strict";

import { SizeColumnsToFitGridStrategy } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import React, { useCallback, useMemo, useRef, useState } from "react";

import { Button } from '@/components/ui/button'
import { ArchiveIcon, FileTextIcon, Pencil1Icon, PlusIcon, ReloadIcon, TrashIcon } from "@radix-ui/react-icons"

const TableComponent = (
    {
        rowData,
        columnDefs,
        loading,
        reload,
        setModalType,
        print,
        exportData,
        dataOnly,
        setRowSelection,
        additionalButton
    }: any) => {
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

    const isRowSelectable = (rowNode: any) => !rowNode.data.isDeleted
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
            {!dataOnly && <div className="flex gap-x-2 py-1 px-2 bg-gray-100 border">
                <Button onClick={() => reload()} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <ReloadIcon className="mr-2 h-4 w-4" />Reload Data
                </Button>
                <Button onClick={() => setModalType('create')} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <PlusIcon className="mr-2 h-4 w-4" />Add New
                </Button>
                <Button onClick={() => setModalType('edit')} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <Pencil1Icon className="mr-2 h-4 w-4" />Edit Data
                </Button>
                <Button onClick={() => setModalType('delete')} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <TrashIcon className="mr-2 h-4 w-4" />Delete
                </Button>
                <Button onClick={print} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <FileTextIcon className="mr-2 h-4 w-4" />Print Data
                </Button>
                <Button onClick={exportData} variant={'ghost'} size={'sm'} className='hover:bg-gray-200'>
                    <ArchiveIcon className="mr-2 h-4 w-4" />Export
                </Button>
                {additionalButton}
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