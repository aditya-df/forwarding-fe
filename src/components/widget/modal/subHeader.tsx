import React from "react";
import { Button } from "@/components/ui/button";
import { IconType } from "react-icons";
import * as Icons from "@radix-ui/react-icons";

type ButtonConfig = {
  key: string;
  icon: IconType | any;
  label: string;
  action: () => void;
  condition?: boolean;
  position: number;
  disabled?: boolean;
  hide?: boolean;
};

export class SubHeaderProps {
  buttons?: ButtonConfig[] = [];
  setModalType?: (type: string) => void;
  customButton?: React.ReactNode;
  hideReload?: boolean;
  reload?: () => void;
  disableEdit?: boolean;
  hideEdit?: boolean;
  disableDelete?: boolean;
  save?: () => void;
  close?: () => void;

  constructor(init?: Partial<SubHeaderProps>) {
    Object.assign(this, init);
  }
}

const SubHeaderButton: React.FC<ButtonConfig> = ({
  icon: Icon,
  label,
  action,
}) => (
  <Button
    onClick={action}
    variant="ghost"
    size="sm"
    className="hover:bg-gray-200"
  >
    <Icon className="mr-2 h-4 w-4" />
    {label}
  </Button>
);

const SubHeader: React.FC<SubHeaderProps> = React.memo(
  ({
    buttons = [],
    setModalType,
    customButton,
    hideReload = false,
    reload,
    disableEdit = false,
    hideEdit = false,
    disableDelete = false,
    save,
    close,
  }) => {
    const providedButtonKeys = new Set(buttons.map((button) => button.key));

    const allButtons = [
      ...(!hideReload && reload
        ? [
            {
              key: "reload",
              icon: Icons.ReloadIcon,
              label: "Reload Data",
              action: reload,
              position: -1,
            },
          ]
        : []),
      ...(setModalType
        ? [
            {
              key: "create",
              label: "Add New",
              icon: Icons.PlusIcon,
              action: () => setModalType("create"),
              position: 1,
            },
            {
              key: "edit",
              label: "Edit Data",
              icon: Icons.Pencil1Icon,
              action: () => setModalType("edit"),
              position: 2,
              disabled: disableEdit,
              hide: hideEdit,
            },
            {
              key: "delete",
              label: "Delete",
              icon: Icons.TrashIcon,
              action: () => setModalType("delete"),
              position: 3,
              disabled: disableDelete,
            },
          ].filter((button) => !providedButtonKeys.has(button.key))
        : []),
      ...(save && !providedButtonKeys.has("save")
        ? [
            {
              key: "save",
              icon: Icons.CheckIcon,
              label: "Save",
              action: save,
              position: 1,
            },
          ]
        : []),
      ...(close && !providedButtonKeys.has("close")
        ? [
            {
              key: "close",
              icon: Icons.Cross2Icon,
              label: "Close",
              action: close,
              position: 2,
            },
          ]
        : []),
      ...buttons,
    ].sort((a, b) => {
      if (a.position === b.position) {
        // If positions are the same, prioritize buttons from the 'buttons' parameter
        return buttons.includes(a) ? -1 : 1;
      }
      return a.position - b.position;
    });

    const renderButtons = () =>
      allButtons
        .filter((item) => !item.hide)
        .map(({ key, icon: Icon, label, action, disabled }) => (
          <Button
            key={key}
            onClick={action}
            variant="ghost"
            size="sm"
            className="hover:bg-gray-200"
            disabled={disabled}
          >
            {Icon && <Icon className="mr-2 h-4 w-4" />}
            {label}
          </Button>
        ));

    return (
      <>
        {renderButtons()}
        {customButton}
      </>
    );
  }
);

SubHeader.displayName = "SubHeader";

export default SubHeader;
