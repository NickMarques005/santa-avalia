import React from "react";
import { LuFolderOpen, LuShare2 } from "react-icons/lu";
import styles from "./BannerActions.module.scss";
import { BannerActionsProps } from "./types";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  BANNER_RESOURCE_ACTIONS,
  type BannerResourceAction,
} from "../../constants/bannerActions.constants";

const BannerActions: React.FC<BannerActionsProps> = ({
  iconOnly = false,
  onShare,
  onResourceAction,
}) => (
  <div className={styles.actions}>
    <Button
      variant="glass"
      scheme="white"
      radius="rounded"
      leftIcon={LuShare2}
      iconOnly={iconOnly}
      onClick={onShare}
      aria-label="Compartilhar evento"
    >
      Compartilhar
    </Button>

    <ActionDropdown<BannerResourceAction>
      label={iconOnly ? undefined : "Recursos"}
      icon={LuFolderOpen}
      iconOnly={iconOnly}
      actions={BANNER_RESOURCE_ACTIONS}
      onSelect={onResourceAction}
      buttonVariant="glass"
      buttonScheme="white"
      dropdownVariant="light"
      radius="rounded"
      iconStyle="flat"
      showChevron
      dropdownMaxWidth={220}
      ariaLabel="Recursos"
    />
  </div>
);

export default BannerActions;
