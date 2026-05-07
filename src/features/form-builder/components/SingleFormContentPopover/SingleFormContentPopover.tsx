import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./SingleFormContentPopover.module.scss";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import { SingleFormContentPopoverProps } from "./types";
import { useSingleFormPopoverBehavior } from "../../hooks/ui/useSingleFormPopoverBehavior";
import images from "@/shared/utils/ui/images/images";
import SingleFormStatCard from "./components/SingleFormStatCard";
import SingleFormPopoverHeader from "./components/SingleFormPopoverHeader";
import { LuArrowLeft } from "react-icons/lu";
import { FaListCheck, FaUsers } from "react-icons/fa6";

const SingleFormContentPopover: React.FC<SingleFormContentPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  formTitle,
  formDescription,
  createdAt,
  updatedAt,
  questionsCount,
  responsesCount,
  status,
  placement = "bottom-start",
}) => {
  const { handleExitForm, formatDate } = useSingleFormPopoverBehavior({
    onClose,
  });
  const formLogoImage = images.form_images?.logo?.santaavalia_form_icon_default;

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.popoverContainer}
      placement={placement}
      maxWidth={"380px"}
      overflowEnabled={false}
    >
      <div className={styles.inner}>
        <SingleFormPopoverHeader
          logoSrc={formLogoImage}
          title={formTitle}
          status={status}
        />

        <div className={styles.body}>
          {formDescription && (
            <section className={styles.sectionDescription}>
              <h4 className={styles.sectionTitle}>Descrição</h4>
              <p className={styles.descriptionText}>{formDescription}</p>
            </section>
          )}

          <section className={styles.statsRow}>
            <SingleFormStatCard
              icon={FaListCheck}
              label="Questões"
              value={questionsCount ?? 0}
            />
            <SingleFormStatCard
              icon={FaUsers}
              label="Respostas"
              value={responsesCount ?? 0}
            />
          </section>

          <section className={styles.sectionInfo}>
            <h4 className={styles.sectionTitle}>Informações</h4>
            <div className={styles.timePairs}>
              <div className={styles.timeItem}>
                <span className={styles.timeLabel}>Criado em</span>
                <span className={styles.timeValue}>
                  {formatDate(createdAt)}
                </span>
              </div>
              <div className={styles.timeItem}>
                <span className={styles.timeLabel}>Atualizado em</span>
                <span className={styles.timeValue}>
                  {formatDate(updatedAt)}
                </span>
              </div>
            </div>
          </section>

          <div className={styles.actions}>
            <Button
              scheme="primary"
              variant="outline"
              leftIcon={LuArrowLeft}
              onClick={handleExitForm}
              size="md"
              radius="rounded"
              style={{
                width: "100%",
                maxWidth: "100%",
              }}
            >
              Sair do formulário
            </Button>
          </div>
        </div>
      </div>
    </BasePopover>
  );
};

export default SingleFormContentPopover;
