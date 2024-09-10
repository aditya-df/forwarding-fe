'use client'

import React, { useState, useCallback, useEffect, useMemo } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { LockIcon, UnlockIcon } from 'lucide-react'
import TableComponent from '@/components/layouts/table'
import { ColDef } from "ag-grid-community"
import { Checkbox } from "@/components/ui/checkbox"

import { Data as User } from "@/stores/master/users/model"
import { Toaster } from '@/components/ui/toaster'

const users = [
  { code: 'AGOES', name: 'AGOES DARSONO', department: 'ACC', title: 'Staff', approval: false },
  { code: 'ALDO', name: 'ALDO', department: 'ACC', title: 'Staff', approval: false },
  { code: 'AMIRA', name: 'AMIRA', department: 'CSV', title: 'Staff', approval: false },
  { code: 'ARIF_HLD', name: 'ARIF_HLD', department: 'OTH', title: 'Director', approval: true },
]

const allPermissions = {
  master: [
    { code: '1', name: 'CONTINENTAL' },
    { code: '2', name: 'COUNTRY' },
    { code: '3', name: 'CITY' },
    { code: '4', name: 'PORT' },
    { code: '5', name: 'AIRPORT' },
  ],
  file: [
    { code: '16', name: 'SHIPMENT ORDER' },
    { code: '17', name: 'PRE BOOKING ADVICE' },
    { code: '18', name: 'CONTAINER STATUS' },
    { code: '19', name: 'ESTIMATE PROFIT & LOSS' },
    { code: '20', name: 'PAYMENT REQUEST' },
  ],
  report: [
    { code: '26', name: 'PEB' },
    { code: '27', name: 'CARGO MANIFEST' },
    { code: '28', name: 'DO WITHOUT ORIGINAL BL' },
    { code: '29', name: 'PEMINJAMAN CONTAINER' },
    { code: '30', name: 'NOTICE OF ARRIVAL' },
  ],
  process: [
    { code: '23', name: 'APPROVE PAYMENT REQUEST' },
    { code: '24', name: 'OPEN SHIPMENT ORDER' },
    { code: '25', name: 'CLOSE SHIPMENT ORDER' },
    { code: '116', name: 'APPROVE REPRINT INVOICE' },
    { code: '119', name: 'CLOSE EPL' },
  ],
}

const initialUserPermissions = {
  ARIF_HLD: {
    master: { '1': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '2': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '3': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '4': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '5': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
    file: { '16': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '17': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '18': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '19': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '20': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
    report: { '26': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '27': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '28': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '29': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '30': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
    process: { '23': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '24': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '25': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '116': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '119': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
  },
  AMIRA: {
    master: { '1': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '2': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '3': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '4': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '5': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
    file: { '16': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '17': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '18': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '19': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '20': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
    report: { '26': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false }, '27': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false }, '28': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false }, '29': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false }, '30': { view: true, create: false, edit: false, delete: false, unDelete: false, print: false } },
    process: { '23': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '24': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '25': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '116': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '119': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
  },
  ALDO: {
    master: { '1': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '2': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '3': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '4': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '5': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
    file: { '16': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '17': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '18': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '19': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true }, '20': { view: true, create: true, edit: true, delete: true, unDelete: true, print: true } },
    report: { '26': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '27': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '28': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '29': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '30': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
    process: { '23': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '24': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '25': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '116': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false }, '119': { view: false, create: false, edit: false, delete: false, unDelete: false, print: false } },
  },
}

function PermissionTable({ permissions, userPermissions, onPermissionChange, isEditable, category }: {
    permissions: Array<{ code: string; name: string }>
    userPermissions: Record<string, Record<string, boolean>>
    onPermissionChange: (category: string, code: string, field: string, checked: boolean) => void
    isEditable: boolean
    category: string
  }) {
    const { toast } = useToast()

    const columnDefs: ColDef[] = useMemo(() => [
        { field: 'code', headerName: 'Code', width: 100 },
        { field: 'name', headerName: 'Name', flex: 1 },
        { field: 'view', headerName: 'View', width: 100, cellRenderer: 'checkboxRenderer', cellRendererParams: { isEditable } },
        { field: 'create', headerName: 'Create', width: 100, cellRenderer: 'checkboxRenderer', cellRendererParams: { isEditable } },
        { field: 'edit', headerName: 'Edit', width: 100, cellRenderer: 'checkboxRenderer', cellRendererParams: { isEditable } },
        { field: 'delete', headerName: 'Delete', width: 100, cellRenderer: 'checkboxRenderer', cellRendererParams: { isEditable } },
        { field: 'unDelete', headerName: 'Un-Delete', width: 100, cellRenderer: 'checkboxRenderer', cellRendererParams: { isEditable } },
        { field: 'print', headerName: 'Print', width: 100, cellRenderer: 'checkboxRenderer', cellRendererParams: { isEditable } },
      ], [isEditable])
  
    const rowData = permissions.map(permission => ({
      code: permission.code,
      name: permission.name,
      view: userPermissions[permission.code]?.view || false,
      create: userPermissions[permission.code]?.create || false,
      edit: userPermissions[permission.code]?.edit || false,
      delete: userPermissions[permission.code]?.delete || false,
      unDelete: userPermissions[permission.code]?.unDelete || false,
      print: userPermissions[permission.code]?.print || false,
    }))
  
    const checkboxRenderer = useCallback((params: any) => {
        return (
          <Checkbox
            checked={params.value}
            disabled={!isEditable}
            onCheckedChange={(checked: boolean) => {
              if (isEditable) {
                params.setValue(checked)
                onPermissionChange(category, params.data.code, params.colDef.field, checked)
                toast({
                  title: "Permission Updated",
                  description: `${params.colDef.field} permission for ${params.data.name} has been ${checked ? 'granted' : 'revoked'}.`,
                })
              }
            }}
          />
        )
      }, [isEditable, onPermissionChange, category, toast])
  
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
    )
  }
  
  
  

export default function UserACL() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [userPermissions, setUserPermissions] = useState<Record<string, any>>(initialUserPermissions)  
  const [isEditable, setIsEditable] = useState(false)
  const { toast } = useToast()

  const handleUserSelect = useCallback((user: User) => {
    setSelectedUser(user)
    setIsEditable(false)
  }, [])

  const handlePermissionChange = useCallback((category: string, permissionCode: string, action: string, checked: boolean) => {
    if (selectedUser && isEditable) {
      setUserPermissions((prevPermissions) => ({
        ...prevPermissions,
        [selectedUser.code]: {
          ...prevPermissions[selectedUser.code],
          [category]: {
            ...prevPermissions[selectedUser.code]?.[category],
            [permissionCode]: {
              ...prevPermissions[selectedUser.code]?.[category]?.[permissionCode],
              [action]: checked,
            },
          },
        },
      }))
      toast({
        title: "Permission Updated",
        description: `${action} permission for ${permissionCode} has been ${checked ? 'granted' : 'revoked'}.`,
      })
    }
  }, [selectedUser, isEditable, toast])

  const handleEditToggle = useCallback(() => {
    setIsEditable((prev) => !prev)
    toast({
      title: isEditable ? "Permissions Locked" : "Permissions Unlocked",
      description: isEditable ? "User access rights are now locked." : "You can now edit user access rights.",
    })
  }, [isEditable, toast])

  const userColumnDefs: ColDef[] = [
    { field: 'code', headerName: 'Code', width: 100 },
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'department', headerName: 'Department', width: 120 },
    { field: 'title', headerName: 'Title', width: 120 },
    { field: 'approval', headerName: 'Approval', width: 100, cellRenderer: (params: any) => params.value ? '✓' : '' },
  ]

  return (
    <div className="flex h-screen">
      <div className="w-1/2 p-4 overflow-auto">
        <h2 className="text-2xl font-bold mb-4">User List</h2>
        <TableComponent
          rowData={users}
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
        {selectedUser ? (
          <Tabs defaultValue="master">
            <TabsList>
              <TabsTrigger value="master">Master</TabsTrigger>
              <TabsTrigger value="file">File</TabsTrigger>
              <TabsTrigger value="report">Report</TabsTrigger>
              <TabsTrigger value="process">Process / Setting</TabsTrigger>
            </TabsList>
            <TabsContent value="master">
              <PermissionTable 
                permissions={allPermissions.master} 
                userPermissions={userPermissions[selectedUser.code]?.master || {}}
                onPermissionChange={handlePermissionChange}
                isEditable={isEditable}
                category="master"
              />
            </TabsContent>
            <TabsContent value="file">
              <PermissionTable 
                permissions={allPermissions.file}
                userPermissions={userPermissions[selectedUser.code]?.file || {}}
                onPermissionChange={handlePermissionChange}
                isEditable={isEditable}
                category="file"
              />
            </TabsContent>
            <TabsContent value="report">
              <PermissionTable 
                permissions={allPermissions.report}
                userPermissions={userPermissions[selectedUser.code]?.report || {}}
                onPermissionChange={handlePermissionChange}
                isEditable={isEditable}
                category="report"
              />
            </TabsContent>
            <TabsContent value="process">
              <PermissionTable 
                permissions={allPermissions.process}
                userPermissions={userPermissions[selectedUser.code]?.process || {}}
                onPermissionChange={handlePermissionChange}
                isEditable={isEditable}
                category="process"
              />
            </TabsContent>
          </Tabs>
        ) : (
          <p>Please select a user to view their access rights.</p>
        )}
      </div>
      <Toaster />
    </div>
  )
}