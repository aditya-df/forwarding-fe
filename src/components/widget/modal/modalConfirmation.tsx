import { Button } from "../../ui/button"
import Modal from "./modal"

interface modal {
    open: boolean
    save: (data: any) => void
    close: () => void
}

export default function ModalConfirmation({ open, save, close }: modal) {
    return (
        <Modal open={open}>
            <div className="flex flex-col items-center justify-center gap-6 px-6 py-8">
                <div className="space-y-2 text-center">
                    <h3 className="text-2xl font-bold">Are you sure?</h3>
                    <p className="text-muted-foreground">
                        Please confirm that you wish to proceed with this action. Note that this change is irreversible.
                    </p>
                </div>
                <div className="flex w-full justify-between gap-4">
                    <Button variant="outline" onClick={close}>Cancel</Button>
                    <Button className="flex-1" onClick={save}>Confirm</Button>
                </div>
            </div>
        </Modal>
    )
}