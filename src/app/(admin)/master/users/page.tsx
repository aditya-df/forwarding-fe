"use client";

import { useEffect, useState } from "react";
import { ColDef } from "ag-grid-community";

import { useStore } from "@/stores/master/users/useStore";
import { Data } from "@/stores/master/users/model";
import { dateFormat } from "@/lib/utils";
import { useStore as useStoreCompany } from "@/stores/master/companies/useStore";
import { Data as DataCompany } from "@/stores/master/companies/model";
import { useStore as useStoreDepartment } from "@/stores/master/departments/useStore";
import { Data as DataDepartment } from "@/stores/master/departments/model";
import { useStore as useStoreJob } from "@/stores/master/jobs/useStore";
import { Data as DataJob } from "@/stores/master/jobs/model";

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
import { Cross2Icon, FilePlusIcon } from "@radix-ui/react-icons";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import ModalConfirmation from "@/components/widget/modal/modalConfirmation";
import ModalNotification from "@/components/widget/modal/modalNotification";
import ModalTable from "@/components/widget/modal/modalTable";
import useStoreData from "@/hooks/general/useStoreData";
import { toast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";

interface modal {
  open: boolean;
  save: (data: any) => void;
  close: () => void;
  data?: any;
}
function ModalCreate({ open, save, close, data }: modal) {
  const companiesStore = useStoreCompany();
  const {
    data: companiesData,
    pagination,
    customPagination,
    setCustomPagination,
  } = useStoreData(companiesStore);

  const departmentStore = useStoreDepartment();
  const { data: departmentData } = departmentStore;

  const jobsStore = useStoreJob();
  const { data: jobsData } = jobsStore;

  const [mutatedData, setMutatedData] = useState(new Data());
  useEffect(() => {
    departmentStore.getList({ page: 1, limit: 100 });
    jobsStore.getList({ page: 1, limit: 100 });
  }, []);
  useEffect(() => {
    setMutatedData({ ...data, departmentId: data?.department?.id });
  }, [data]);

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    {
      field: "initialName",
      headerName: "Initial Name",
      cellStyle: { textAlign: "center" },
    },
    { field: "name", headerName: "Company" },
  ]);
  const [jobColumn, setJobColumn] = useState<ColDef[]>([
    {
      field: "jobName",
      headerName: "Name",
    },
  ]);

  const [cityModal, setCityModal] = useState(false);
  const setCitySelected = (company: DataCompany) => {
    if (company && company.id !== undefined) {
      setCityModal(false);
      setMutatedData({
        ...mutatedData,
        company,
      });
    }
  };
  const [selectedJob, setSelectedJob] = useState("");
  const addJob = () => {
    const filteredJobs = jobsData.find((j) => j.jobCode === selectedJob);
    if (selectedJob && Array.isArray(mutatedData.jobs)) {
      setMutatedData({
        ...mutatedData,
        jobs: [...mutatedData.jobs, filteredJobs],
      });
    } else {
      setMutatedData({
        ...mutatedData,
        jobs: [filteredJobs],
      });
    }
    setSelectedJob("");
  };
  const deleteJob = () => {
    const filteredJobs = jobsData.find((j) => j.id === selectedJob);
    if (Array.isArray(mutatedData.jobs) && filteredJobs) {
      setMutatedData({
        ...mutatedData,
        jobs: mutatedData.jobs.filter((j) => j !== selectedJob),
      });
    }
    setSelectedJob("");
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto pt-0">
        <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b">
          <DialogTitle>Privileged User Set Up</DialogTitle>
          <DialogDescription className="mt-2">
            <Button
              onClick={() => save(mutatedData)}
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
              Close
            </Button>
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory htmlFor="code" className="text-right">
              User Code
            </Label>
            <Input
              id="code"
              className="col-span-3"
              value={mutatedData.code}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, code: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory htmlFor="int-name" className="text-right">
              Name
            </Label>
            <Input
              id="int-name"
              className="col-span-3"
              value={mutatedData.name}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, name: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory htmlFor="password" className="text-right">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              className="col-span-3"
              value={mutatedData.password}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, password: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory htmlFor="confirmPassword" className="text-right">
              Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              className="col-span-3"
              value={mutatedData.confirmPassword || ""}
              onChange={(e) =>
                setMutatedData({
                  ...mutatedData,
                  confirmPassword: e.target.value,
                })
              }
            />
            {mutatedData.password !== mutatedData.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                Passwords do not match
              </p>
            )}
          </div>

          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory htmlFor="email" className="text-right">
              Email
            </Label>
            <Input
              id="email"
              className="col-span-3"
              value={mutatedData.email}
              onChange={(e) =>
                setMutatedData({ ...mutatedData, email: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory className="text-right">
              Company
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="company_code"
                className="w-16"
                disabled
                value={mutatedData.company?.initialName}
              />
              <ModalTable
                title="Company"
                loading={false}
                trigger={":"}
                open={cityModal}
                onOpenChange={setCityModal}
                columnDefs={columnDefs}
                rowData={companiesData}
                dataOnly
                setRowSelection={setCitySelected}
                limit={pagination.limit}
                setLimit={pagination.setLimit}
                currentPage={pagination.currentPage}
                totalData={pagination.totalData}
                totalPages={pagination.totalPages}
                setPage={pagination.setPage}
                addCustomPagination={(data) => {
                  setCustomPagination({ ...customPagination, ...data });
                }}
              />
              <Input
                id="company_name"
                className="flex-1"
                disabled
                value={mutatedData.company?.name}
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label htmlFor="city" className="text-right">
              City
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="continent_code"
                className="w-16"
                disabled
                value={mutatedData.company?.city?.internationalCode}
              />
              <Input
                id="continent_name"
                className="flex-1"
                disabled
                value={mutatedData.company?.city?.name}
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 items-center">
            <Label mandatory htmlFor="initial-company" className="text-right">
              User Type
            </Label>
            <Select
              value={mutatedData.userType}
              onValueChange={(value) =>
                setMutatedData({ ...mutatedData, userType: value })
              }
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select User Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="User">User</SelectItem>
                <SelectItem value="Admin Company">Admin Company</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="border rounded pb-4">
            <h3 className="py-1 px-4 bg-blue-100">Position</h3>

            <div className="px-4 mt-4 space-y-4">
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label mandatory htmlFor="int-name" className="text-right">
                  Department
                </Label>
                <RadioGroup
                  value={mutatedData.departmentId}
                  onValueChange={(e) =>
                    setMutatedData({ ...mutatedData, departmentId: e })
                  }
                  className="flex col-span-3 justify-between"
                >
                  {departmentData.map(
                    (department: DataDepartment, index: number) => {
                      return (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <RadioGroupItem
                            value={department?.id || ""}
                            id={department.departmentName}
                          />
                          <Label htmlFor={department.departmentName}>
                            {department.departmentName}
                          </Label>
                        </div>
                      );
                    }
                  )}
                </RadioGroup>
              </div>
              <div className="grid grid-cols-4 gap-4 items-center">
                <Label mandatory htmlFor="int-name" className="text-right">
                  Title
                </Label>
                <RadioGroup
                  defaultValue="comfortable"
                  className="flex col-span-3 justify-between"
                  value={mutatedData.positionTitle}
                  onValueChange={(value: any) =>
                    setMutatedData({ ...mutatedData, positionTitle: value })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Director" id="t1" />
                    <Label htmlFor="t1">Director</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="General Manager" id="t2" />
                    <Label htmlFor="t2">General Mgr</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Manager" id="t3" />
                    <Label htmlFor="t3">Manager</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Staff" id="t4" />
                    <Label htmlFor="t4">Staff</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          <div className="border rounded pb-4">
            <h3 className="py-1 px-4 bg-blue-100">Job Owner</h3>

            <div className="px-4 mt-4 space-y-4">
              <Select
                value={selectedJob}
                onValueChange={(value) => setSelectedJob(value)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Job Owner" />
                </SelectTrigger>
                <SelectContent>
                  {jobsData.map((job: DataJob, index: number) => {
                    return (
                      <SelectItem key={index} value={job.jobCode}>
                        {job.jobName}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>

              <Table
                loading={false}
                rowData={mutatedData.jobs}
                columnDefs={jobColumn}
                setRowSelection={setSelectedJob}
                dataOnly
              />

              <div className="flex gap-x-2">
                <Button
                  size={"sm"}
                  onClick={addJob}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Add
                </Button>
                <Button
                  size={"sm"}
                  onClick={deleteJob}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function UserPage() {
  const store = useStore();
  const {
    data: dataStore,
    pagination,
    loadData,
    customPagination,
    setCustomPagination,
  } = useStoreData(store);

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    {
      field: "isDeleted",
      headerName: "del",
      width: 100,
      cellDataType: "text",
      valueFormatter: (params) => (params.value ? "X" : ""),
    },
    { field: "code", headerName: "Username" },
    { field: "name", headerName: "Name" },
    { field: "email", headerName: "Email" },
    { field: "department.departmentName", headerName: "Department" },
    { field: "company.name", headerName: "Company" },
    {
      field: "createdAt",
      headerName: "Entry Date",
      valueFormatter: (p) => dateFormat(p.value),
    },
  ]);

  const [selectedData, setSelectedData] = useState<Data>();
  const [modalType, setModalType] = useState("");
  const closeModal = () => {
    setModalType("");
  };

  const handleSaveModal = async (data: any) => {
    if (modalType === "edit") {
      await store.update(data);
    } else {
      await store.create(data);
    }

    if (!pagination.error) {
      closeModal();
      setSelectedData(new Data());
      loadData();
    }
  };
  const handleDelete = () => {
    if (selectedData?.id) {
      store.delete(selectedData.id);
      closeModal();
      setSelectedData(new Data());
    }
  };
  useEffect(() => {
    if (pagination.error) {
      const errorMessage = pagination.errorData.result.map((error: any) => {
        return error.messages.map((message: string) => {
          return message;
        });
      });
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        duration: 30000,
        description: (
          <ul className="list-disc list-inside">
            {errorMessage.flat().map((message: string, index: number) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        ),
      });
    }
  }, [pagination.error]);
  useEffect(() => {
    if (modalType === "create") {
      setSelectedData(new Data());
    }
  }, [modalType]);

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Master User</h1>
      </div>

      <div>
        <Table
          loading={pagination.loading}
          rowData={dataStore}
          columnDefs={columnDefs}
          setModalType={setModalType}
          reload={loadData}
          setRowSelection={setSelectedData}
          limit={pagination.limit}
          setLimit={pagination.setLimit}
          currentPage={pagination.currentPage}
          totalData={pagination.totalData}
          totalPages={pagination.totalPages}
          setPage={pagination.setPage}
          addCustomPagination={(data) => {
            setCustomPagination({ ...customPagination, ...data });
          }}
        />
      </div>

      <ModalCreate
        open={
          modalType === "create" ||
          (modalType === "edit" &&
            selectedData?.name != null &&
            "name" in selectedData)
        }
        close={closeModal}
        save={handleSaveModal}
        data={selectedData}
      />
      <ModalConfirmation
        open={
          modalType === "delete" &&
          selectedData?.name != null &&
          "id" in selectedData
        }
        close={closeModal}
        save={handleDelete}
      />
      <ModalNotification
        open={
          (modalType === "delete" || modalType === "edit") &&
          selectedData?.name == null
        }
        close={closeModal}
        save={handleDelete}
      />
      <Toaster />
    </div>
  );
}
