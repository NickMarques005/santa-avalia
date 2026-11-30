import React from "react";
import clsx from "clsx";
import pageStyles from "../../pages/edit/EditEventPages.module.scss";
import { PageSkeleton } from "@/shared/components/feedback/skeleton";

/** Skeleton padrão das abas do edit event: stats + barra de controls + grid de conteúdo. */
const EditEventPageSkeleton: React.FC = () => (
  <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)} aria-hidden>
    <PageSkeleton stats={4} sections={[48]} content="grid" contentItems={6} contentCardHeight={160} />
  </div>
);

export default EditEventPageSkeleton;
