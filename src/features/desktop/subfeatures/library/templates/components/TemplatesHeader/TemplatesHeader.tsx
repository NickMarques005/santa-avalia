import HelpButton from "@/features/documentation/components/HelpButton";
import DesktopSimpleHeader from "@/features/desktop/components/DesktopSimpleHeader";

const TemplatesHeader = () => {
  return (
    <DesktopSimpleHeader
      title={"Templates"}
      titleAddon={<HelpButton slug="biblioteca/introducao" size="sm" mobileSize="xs" variant="ghost" />}
    />
  );
};

export default TemplatesHeader;
