import { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogDescription, DialogHeader } from "../../ui/dialog"
import { Button } from "../../ui/button"
import ModalSubHeader, { SubHeaderProps } from './subHeader'
import { cn } from "@/lib/utils"

export class ModalComponentProps extends SubHeaderProps {
    open!: boolean
    onOpenChange?: (open: boolean) => void

    title?: string
    trigger?: any
    children?: any

    contentClassName?: string
    appendContent?: any
    disabled?: boolean = false
}

const Modal: React.FC<ModalComponentProps> = (props) => {
    const { open, onOpenChange, title, trigger, children, contentClassName, appendContent, disabled, ...subHeaderProps } = props

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {
                trigger && <DialogTrigger asChild>
                    <Button variant={'outline'} className="w-fit" disabled={disabled}>{trigger}</Button>
                </DialogTrigger>
            }
            <DialogContent className={cn(contentClassName, 'max-h-[95vh] overflow-y-auto pt-0')} >
                {title &&
                    <DialogHeader className="sticky top-0 bg-background pt-6 pb-2 border-b">
                        <DialogTitle>
                            {title}
                        </DialogTitle>
                        <DialogDescription className='mt-2'>
                            <ModalSubHeader
                                {...subHeaderProps}
                            />
                        </DialogDescription>
                    </DialogHeader>
                }
                {appendContent}
                {children}
            </DialogContent>
        </Dialog>
    )
}

export default Modal