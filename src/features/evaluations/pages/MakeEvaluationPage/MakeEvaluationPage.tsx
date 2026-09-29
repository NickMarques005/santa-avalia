import { useParams } from "react-router-dom";
import { EvaluationAnsweringProviderGroup } from "@/app/contexts/local/evaluation-answering/EvaluationAnsweringProviderGroup";
import MakeEvaluationContent from "./components/MakeEvaluationContent";

const MakeEvaluationPage = () => {
    const { evaluationId } = useParams<{ evaluationId: string }>();

    if (!evaluationId) return null;

    return (
        <EvaluationAnsweringProviderGroup evaluationId={evaluationId}>
            <MakeEvaluationContent />
        </EvaluationAnsweringProviderGroup>
    );
};

export default MakeEvaluationPage;
