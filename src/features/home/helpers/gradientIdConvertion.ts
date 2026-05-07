/** Converte eventId em id SVG seguro (sem espaços ou caracteres especiais) */
export function toGradientId(eventId: string): string {
    return `avg-grad-${eventId.replace(/[^a-zA-Z0-9-_]/g, "")}`;
}