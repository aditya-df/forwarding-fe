import { useState } from "react"

import ModalTable from "@/components/widget/modal/modalTable"
import PageLayout from "@/components/layouts/PageLayout"
import Table from '@/components/transactions/payment-request/table'

export default function Page() {

    return (
        <PageLayout title="Payment Request">
            <Table />
        </PageLayout>
    )
}