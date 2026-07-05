import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./RequestDetailsPage.module.scss";
import { CompleteAdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import { LuArrowLeft } from "react-icons/lu";
import { useRequestDetails } from "./hooks/useRequestDetails";
import { useRequestDetailActions } from "./hooks/useRequestDetailActions";
import InvalidRequestFallback from "./components/InvalidRequestFallback";
import RequestDetailsSkeleton from "./components/RequestDetailsSkeleton";
import RequestDetailsHeader from "./components/RequestDetailsHeader";
import RequestDetailsActions from "./components/RequestDetailsActions";
import RequestDetailsBody from "./components/RequestDetailsBody";

const RequestDetailsPage: React.FC = () => {
  const { requestId } = useParams<{ requestId: string }>();
  const navigate = useNavigate();

  const { request, isLoading, isNotFound, refresh } = useRequestDetails(
    requestId ?? "",
  );

  const { handleApprove, rejectForm, isApproving, isRejecting } =
    useRequestDetailActions({
      requestId: requestId ?? "",
      // Refetch após ação bem-sucedida para refletir o novo status
      onApproveSuccess: refresh,
      onRejectSuccess: refresh,
    });

  const handleGoBack = () => navigate(CompleteAdminManageUserPaths.REQUESTS);

  const isInvalidId = !requestId || requestId.trim() === "";

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.detailsContainer}>
          <div className={styles.topBar}>
            <IconToggleButton
              icon={LuArrowLeft}
              iconSize={20}
              ariaLabel="Voltar para solicitações"
              onClick={handleGoBack}
              variant="ghost"
              scheme="neutral"
              size="md"
            />
            <AppRouteBreadcrumb
              variant="admin"
              size="sm"
              labelMap={{
                [requestId ?? ""]: isLoading
                  ? "Carregando..."
                  : (request?.title ?? "Detalhes"),
              }}
            />
          </div>

          {isInvalidId || isNotFound ? (
            <InvalidRequestFallback />
          ) : isLoading ? (
            <RequestDetailsSkeleton />
          ) : request ? (
            <div className={styles.contentGrid}>
              <div className={styles.mainColumn}>
                <RequestDetailsHeader request={request} />
                <RequestDetailsBody request={request} />
              </div>
              <aside className={styles.sideColumn}>
                <RequestDetailsActions
                  request={request}
                  onApprove={handleApprove}
                  isApproving={isApproving}
                  isRejecting={isRejecting}
                  rejectForm={rejectForm}
                />
              </aside>
            </div>
          ) : (
            <InvalidRequestFallback />
          )}
        </div>
      </div>
    </section>
  );
};

export default RequestDetailsPage;
