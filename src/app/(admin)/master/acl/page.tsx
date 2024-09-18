"use client";

import React, { useState, useCallback, useEffect, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { LockIcon, UnlockIcon } from "lucide-react";
import TableComponent from "@/components/layouts/table";
import { ColDef } from "ag-grid-community";
import { Checkbox } from "@/components/ui/checkbox";

import { Data as User } from "@/stores/master/users/model";
import { Toaster } from "@/components/ui/toaster";

import { useStore } from "@/stores/master/users/useStore";
import { Data } from "@/stores/master/users/model";

import { useStore as permissionStore } from "@/stores/master/permission/useStore";
import { Data as PermissionData } from "@/stores/master/permission/model";

import useStoreData from "@/hooks/general/useStoreData";
import { permission } from "process";

// const users = [
//   { code: 'AGOES', name: 'AGOES DARSONO', department: 'ACC', title: 'Staff', approval: false },
//   { code: 'ALDO', name: 'ALDO', department: 'ACC', title: 'Staff', approval: false },
//   { code: 'AMIRA', name: 'AMIRA', department: 'CSV', title: 'Staff', approval: false },
//   { code: 'ARIF_HLD', name: 'ARIF_HLD', department: 'OTH', title: 'Director', approval: true },
// ]

// const allPermissions = {
//   master: [
//     { code: '1', name: 'CONTINENTAL' },
//     { code: '2', name: 'COUNTRY' },
//     { code: '3', name: 'CITY' },
//     { code: '4', name: 'PORT' },
//     { code: '5', name: 'AIRPORT' },
//   ],
//   file: [
//     { code: '16', name: 'SHIPMENT ORDER' },
//     { code: '17', name: 'PRE BOOKING ADVICE' },
//     { code: '18', name: 'CONTAINER STATUS' },
//     { code: '19', name: 'ESTIMATE PROFIT & LOSS' },
//     { code: '20', name: 'PAYMENT REQUEST' },
//   ],
//   report: [
//     { code: '26', name: 'PEB' },
//     { code: '27', name: 'CARGO MANIFEST' },
//     { code: '28', name: 'DO WITHOUT ORIGINAL BL' },
//     { code: '29', name: 'PEMINJAMAN CONTAINER' },
//     { code: '30', name: 'NOTICE OF ARRIVAL' },
//   ],
//   process: [
//     { code: '23', name: 'APPROVE PAYMENT REQUEST' },
//     { code: '24', name: 'OPEN SHIPMENT ORDER' },
//     { code: '25', name: 'CLOSE SHIPMENT ORDER' },
//     { code: '116', name: 'APPROVE REPRINT INVOICE' },
//     { code: '119', name: 'CLOSE EPL' },
//   ],
// }

// const initialUserPermissions = {
//   ARIF_HLD: {
//     master: { '1': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '2': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '3': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '4': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '5': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
//     file: { '16': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '17': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '18': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '19': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '20': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
//     report: { '26': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '27': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '28': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '29': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '30': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
//     process: { '23': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '24': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '25': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '116': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '119': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
//   },
//   AMIRA: {
//     master: { '1': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '2': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '3': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '4': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '5': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
//     file: { '16': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '17': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '18': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '19': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '20': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
//     report: { '26': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false }, '27': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false }, '28': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false }, '29': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false }, '30': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false } },
//     process: { '23': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '24': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '25': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '116': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '119': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
//   },
//   ALDO: {
//     master: { '1': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '2': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '3': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '4': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '5': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
//     file: { '16': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '17': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '18': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '19': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '20': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
//     report: { '26': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '27': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '28': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '29': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '30': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
//     process: { '23': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '24': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '25': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '116': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '119': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
//   },
// }

function PermissionTable({
  userPermissions,
  onPermissionChange,
  isEditable,
  category,
}: {
  userPermissions: PermissionData[];
  onPermissionChange: (
    category: string,
    code: number,
    field: string,
    checked: boolean,
    permissionId: number
  ) => void;
  isEditable: boolean;
  category: string;
}) {
  const { toast } = useToast();

  const columnDefs: ColDef[] = useMemo(
    () => [
      // { field: "code", headerName: "Code", width: 100 },
      { field: "name", headerName: "Name", flex: 1 },
      {
        field: "view",
        headerName: "View",
        width: 100,
        cellRenderer: "checkboxRenderer",
        cellRendererParams: { isEditable },
      },
      {
        field: "create",
        headerName: "Create",
        width: 100,
        cellRenderer: "checkboxRenderer",
        cellRendererParams: { isEditable },
      },
      {
        field: "edit",
        headerName: "Edit",
        width: 100,
        cellRenderer: "checkboxRenderer",
        cellRendererParams: { isEditable },
      },
      {
        field: "delete",
        headerName: "Delete",
        width: 100,
        cellRenderer: "checkboxRenderer",
        cellRendererParams: { isEditable },
      },
      {
        field: "unDelete",
        headerName: "Un-Delete",
        width: 100,
        cellRenderer: "checkboxRenderer",
        cellRendererParams: { isEditable },
      },
      {
        field: "print",
        headerName: "Print",
        width: 100,
        cellRenderer: "checkboxRenderer",
        cellRendererParams: { isEditable },
      },
    ],
    [isEditable]
  );

  const rowData = userPermissions.map((userPermission) => {
    // const userPermission = userPermissions.find(
    //   (p) => p.permission.id.toString() === permission.code
    // );
    return {
      code: userPermission?.id,
      permissionId: userPermission?.permission.id,
      name: userPermission?.permission.name || "",
      view: userPermission?.view || false,
      create: userPermission?.create || false,
      edit: userPermission?.edit || false,
      delete: userPermission?.delete || false,
      unDelete: userPermission?.unDelete || false,
      print: userPermission?.print || false,
    };
  });

  const checkboxRenderer = useCallback(
    (params: any) => {
      return (
        <Checkbox
          checked={params.value}
          disabled={!isEditable}
          onCheckedChange={(checked: boolean) => {
            if (isEditable) {
              params.setValue(checked);
              onPermissionChange(
                category,
                params.data.code,
                params.colDef.field,
                checked,
                params.data.permissionId
              );
              toast({
                title: "Permission Updated",
                description: `${params.colDef.field} permission for ${
                  params.data.name
                } has been ${checked ? "granted" : "revoked"}.`,
              });
            }
          }}
        />
      );
    },
    [isEditable, onPermissionChange, category, toast]
  );

  return (
    <TableComponent
      key={`table-${isEditable}`}
      rowData={rowData}
      columnDefs={columnDefs}
      dataOnly={true}
      setRowSelection={() => {}}
      frameworkComponents={{
        checkboxRenderer: checkboxRenderer,
      }}
    />
  );
}

export default function UserACL() {
  const store = useStore();
  const {
    data: dataStore,
    pagination,
    loadData,
    customPagination,
    setCustomPagination,
  } = useStoreData(store);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userPermissions, setUserPermissions] = useState<
    Record<string, PermissionData[]>
  >({});
  const [isEditable, setIsEditable] = useState(false);
  const { toast } = useToast();

  const permissionStoreInstance = permissionStore();

  const handleUserSelect = useCallback(
    (user: User) => {
      setSelectedUser(user);
      setIsEditable(false);

      // Fetch permissions for the selected user
      if (user) {
        if (user.id) {
          permissionStoreInstance
            .getDetail(user.id)
            .then((permissions: PermissionData[]) => {
              setUserPermissions(() => ({
                [user.id ?? ""]: permissions,
              }));
            });
        }
      }
    },
    [permissionStoreInstance]
  );

  const handlePermissionChange = useCallback(
    (
      category: string,
      permissionCode: number | null,
      action: string,
      checked: boolean,
      permissionId: number
    ) => {
      if (selectedUser && isEditable) {
        setUserPermissions((prevPermissions) => {
          if (!selectedUser.id) {
            return prevPermissions;
          }

          const updatedPermissions = prevPermissions[selectedUser.id].map(
            (permission) => {
              if (permission.id === permissionCode) {
                return { ...permission, [action]: checked };
              }
              return permission;
            }
          );

          const newPermissions = {
            ...prevPermissions,
            [selectedUser.id]: updatedPermissions,
          };

          // Use the updated permissions for the API call
          const updatedPermission = newPermissions[selectedUser.id].find(
            (p) => p.id === permissionCode
          );
          if (updatedPermission && permissionCode !== null) {
            const permissionToUpdate: PermissionData = {
              id: permissionCode,
              userId: selectedUser.id,
              permissionId: updatedPermission.permission.id,
              view: updatedPermission.view,
              create: updatedPermission.create,
              edit: updatedPermission.edit,
              delete: updatedPermission.delete,
              unDelete: updatedPermission.unDelete,
              print: updatedPermission.print,
              permission: updatedPermission.permission,
            };

            permissionStoreInstance.update(permissionToUpdate);
          }

          return newPermissions;
        });

        toast({
          title: "Permission Updated",
          description: `${action} permission for ${permissionCode} has been ${
            checked ? "granted" : "revoked"
          }.`,
        });
      }
    },
    [selectedUser, isEditable, permissionStoreInstance]
  );

  const handleEditToggle = useCallback(() => {
    setIsEditable((prev) => !prev);
    toast({
      title: isEditable ? "Permissions Locked" : "Permissions Unlocked",
      description: isEditable
        ? "User access rights are now locked."
        : "You can now edit user access rights.",
    });
  }, [isEditable, toast]);

  const [userColumnDefs, setUserColumnDefs] = useState<ColDef[]>([
    { field: "code", headerName: "Code", width: 100 },
    { field: "name", headerName: "Name", flex: 1 },
    { field: "company.name", headerName: "Company" },
    {
      field: "department.departmentName",
      headerName: "Department",
      width: 120,
    },
    { field: "positionTitle", headerName: "Title", width: 120 },
  ]);

  return (
    <div className="flex h-screen">
      <div className="w-1/2 p-4 overflow-auto">
        <h2 className="text-2xl font-bold mb-4">User List</h2>
        <TableComponent
          rowData={dataStore}
          columnDefs={userColumnDefs}
          setRowSelection={handleUserSelect}
          dataOnly={true}
        />
      </div>
      <div className="w-1/2 p-4 overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">User Access Rights</h2>
          {selectedUser && (
            <div className="flex items-center space-x-2">
              <Switch
                id="edit-mode"
                checked={isEditable}
                onCheckedChange={handleEditToggle}
              />
              <Label htmlFor="edit-mode">
                {isEditable ? (
                  <UnlockIcon className="h-4 w-4" />
                ) : (
                  <LockIcon className="h-4 w-4" />
                )}
              </Label>
            </div>
          )}
        </div>
        {selectedUser && selectedUser.id && userPermissions[selectedUser.id] ? (
          <Tabs defaultValue="master">
            <TabsList>
              <TabsTrigger value="master">Master</TabsTrigger>
              <TabsTrigger value="file">File</TabsTrigger>
              <TabsTrigger value="report">Report</TabsTrigger>
              <TabsTrigger value="process">Process / Setting</TabsTrigger>
            </TabsList>
            <TabsContent value="master">
              <PermissionTable
                userPermissions={userPermissions[selectedUser.id].filter(
                  (p) => p.permission.category === "MASTER"
                )}
                onPermissionChange={handlePermissionChange}
                isEditable={isEditable}
                category="MASTER"
              />
            </TabsContent>
            <TabsContent value="file">
              <PermissionTable
                userPermissions={userPermissions[selectedUser.id].filter(
                  (p) => p.permission.category === "FILE"
                )}
                onPermissionChange={handlePermissionChange}
                isEditable={isEditable}
                category="FILE"
              />
            </TabsContent>
            <TabsContent value="report">
              <PermissionTable
                userPermissions={userPermissions[selectedUser.id].filter(
                  (p) => p.permission.category === "REPORT"
                )}
                onPermissionChange={handlePermissionChange}
                isEditable={isEditable}
                category="REPORT"
              />
            </TabsContent>
            <TabsContent value="process">
              <PermissionTable
                userPermissions={userPermissions[selectedUser.id].filter(
                  (p) => p.permission.category === "PROCESS"
                )}
                onPermissionChange={handlePermissionChange}
                isEditable={isEditable}
                category="PROCESS"
              />
            </TabsContent>
          </Tabs>
        ) : (
          <p>Please select a user to view their access rights.</p>
        )}
      </div>
      <Toaster />
    </div>
  );
}
