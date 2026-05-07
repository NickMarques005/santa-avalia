import { ScoreDistributionChartPoint, ScoreDistributionDocument } from "@/shared/types/features/scoring/score-distribution.types";

// Mapeia o documento de valores de scores de projetos em array ordenados que o grafico espera
export function mapScoreDistributionToChartPoints(
    doc: ScoreDistributionDocument
): ScoreDistributionChartPoint[] {
    return [
        { range: "0 – 4",  projectCount: doc.bucket_0_4  },
        { range: "5 – 6",  projectCount: doc.bucket_5_6  },
        { range: "7 – 8",  projectCount: doc.bucket_7_8  },
        { range: "9 – 10", projectCount: doc.bucket_9_10 },
    ];
}