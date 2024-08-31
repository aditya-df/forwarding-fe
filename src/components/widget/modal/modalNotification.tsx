import { Button } from "../../ui/button"
import { Dialog, DialogContent } from "../../ui/dialog"

interface modal {
    open: boolean
    save?: (data: any) => void
    close: () => void
    data?: any
}

export default function ModalNotification({ open, save, close, data }: modal) {
    return (
        <Dialog open={open} onOpenChange={close}>
            <DialogContent className="sm:max-w-[420px]">
                <div className="flex flex-col items-center justify-center gap-6 px-6 py-8">
                    <div className="space-y-2 text-center">
                        <h3 className="text-2xl font-bold">Information</h3>
                        <p className="text-muted-foreground">
                            Please select Data first
                        </p>
                    </div>
                    <div className="flex w-full justify-between gap-4">
                        <Button className="flex-1" onClick={close}>Ok</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}