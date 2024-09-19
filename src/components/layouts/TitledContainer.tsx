import { Label, LabelProps } from "../ui/label";

export interface TitleContainerProps extends LabelProps {
  children: React.ReactNode;
  title: string;
  className?: string;
}
const TitleContainer: React.FC<TitleContainerProps> = (props) => {
  const { children, title, className, ...labelProps } = props;
  return (
    <div className={["border rounded", className].join(" ")}>
      <div className="py-1 px-2 bg-blue-50 text-blue-500 w-full">
        <Label {...labelProps} className="font-semibold">
          {title}
        </Label>
      </div>
      <div className="p-2 overflow-y-auto space-y-2">{children}</div>
    </div>
  );
};

export default TitleContainer;
