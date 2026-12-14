/**
 * Textura sutil de grano analógico/papel sobre el viewport.
 * pointer-events-none y opacity-[0.03] para tacto impreso sin afectar contraste.
 */
export default function PaperGrain() {
  return (
    <div
      aria-hidden="true"
      className="analog-grain pointer-events-none fixed inset-0 z-50 opacity-[0.03]"
    />
  );
}
