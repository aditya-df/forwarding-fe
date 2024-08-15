import Modal, { ModalComponentProps } from './modal'
import Table, { TableComponentProps } from '../../layouts/table'

interface ModalTable extends ModalComponentProps, TableComponentProps { }

const ModalTable: React.FC<ModalTable> = (props) => {
    const { ...modalProps } = props;
    const { ...tableProps } = props;

    return (
        <Modal
            {...modalProps}
        >
            <Table
                {...tableProps}
            />
        </Modal>
    )
}

export default ModalTable