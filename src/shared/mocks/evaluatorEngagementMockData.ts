import { EvaluatorEngagementResponse } from "../../features/evaluations/types/evaluator.types";

export const evaluatorEngagementMock: Record<string, EvaluatorEngagementResponse> = {
    "evt-1": {
        eventId: "evt-1",
        eventName: "Feira de Ciências 2024",
        evaluators: [
            { evaluatorId: "u-1", evaluatorName: "Ana Lima",      assignedCount: 8,  completedCount: 8  },
            { evaluatorId: "u-2", evaluatorName: "Carlos Souza",  assignedCount: 8,  completedCount: 6  },
            { evaluatorId: "u-3", evaluatorName: "Beatriz Nunes", assignedCount: 8,  completedCount: 8  },
            { evaluatorId: "u-4", evaluatorName: "Diego Ferreira",assignedCount: 8,  completedCount: 4  },
            { evaluatorId: "u-5", evaluatorName: "Elena Costa",   assignedCount: 8,  completedCount: 7  },
            { evaluatorId: "u-6", evaluatorName: "Felipe Rocha",  assignedCount: 8,  completedCount: 5  },
        ],
    },
    "evt-2": {
        eventId: "evt-2",
        eventName: "Mostra Cultural",
        evaluators: [
            { evaluatorId: "u-1", evaluatorName: "Ana Lima",      assignedCount: 6,  completedCount: 2  },
            { evaluatorId: "u-3", evaluatorName: "Beatriz Nunes", assignedCount: 6,  completedCount: 5  },
            { evaluatorId: "u-7", evaluatorName: "Gustavo Melo",  assignedCount: 6,  completedCount: 6  },
            { evaluatorId: "u-8", evaluatorName: "Helena Dias",   assignedCount: 6,  completedCount: 1  },
        ],
    },
    "evt-3": {
        eventId: "evt-3",
        eventName: "Olimpíada de Matemática",
        evaluators: [
            { evaluatorId: "u-2", evaluatorName: "Carlos Souza",  assignedCount: 10, completedCount: 10 },
            { evaluatorId: "u-5", evaluatorName: "Elena Costa",   assignedCount: 10, completedCount: 10 },
            { evaluatorId: "u-9", evaluatorName: "Igor Tavares",  assignedCount: 10, completedCount: 9  },
            { evaluatorId: "u-10",evaluatorName: "Julia Pinto",   assignedCount: 10, completedCount: 10 },
            { evaluatorId: "u-11",evaluatorName: "Lucas Barros",  assignedCount: 10, completedCount: 9  },
        ],
    },
    "evt-4": {
        eventId: "evt-4",
        eventName: "Semana de Arte",
        evaluators: [
            { evaluatorId: "u-4", evaluatorName: "Diego Ferreira",assignedCount: 5,  completedCount: 1  },
            { evaluatorId: "u-6", evaluatorName: "Felipe Rocha",  assignedCount: 5,  completedCount: 2  },
            { evaluatorId: "u-8", evaluatorName: "Helena Dias",   assignedCount: 5,  completedCount: 0  },
        ],
    },
};