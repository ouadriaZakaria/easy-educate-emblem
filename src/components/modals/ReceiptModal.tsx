import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useApp } from "@/context/AppContext";
import { Printer } from "lucide-react";

interface ReceiptModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  paymentId: string;
}

export function ReceiptModal({ open, onOpenChange, paymentId }: ReceiptModalProps) {
  const { payments, students, classes, subjects, enrollments, orgSettings } = useApp();

  const payment = payments.find((p) => p.id === paymentId);
  if (!payment) return null;

  const student = students.find((s) => s.id === payment.studentId);
  const cls = classes.find((c) => c.id === payment.classId);
  const subject = subjects.find((s) => s.id === cls?.subjectId);
  const enrollment = enrollments.find((e) => e.id === payment.enrollmentId);

  const fmt = (n: number) =>
    new Intl.NumberFormat("fr-DZ", { style: "currency", currency: "DZD" }).format(n);

  const remaining = enrollment ? enrollment.totalAmount - enrollment.amountPaid : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden bg-white">

        {/* ── Receipt body (shown on screen + printed) ── */}
        <div
          id="receipt-print"
          style={{
            fontFamily: "Arial, sans-serif",
            fontSize: "11pt",
            color: "#111",
            padding: "28px 32px",
            lineHeight: 1.45,
          }}
        >
          {/* Letterhead */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              borderBottom: "2pt solid #1e293b",
              paddingBottom: "12px",
              marginBottom: "18px",
            }}
          >
            <div>
              {orgSettings.logoUrl ? (
                <img
                  src={orgSettings.logoUrl}
                  alt="Logo"
                  style={{ width: "48px", height: "48px", objectFit: "contain", marginBottom: "6px" }}
                />
              ) : (
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "#1e293b",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "20pt",
                    borderRadius: "6px",
                    marginBottom: "6px",
                  }}
                >
                  {orgSettings.shortName.charAt(0)}
                </div>
              )}
              <div style={{ fontSize: "14pt", fontWeight: "bold", color: "#1e293b" }}>
                {orgSettings.name}
              </div>
              <div style={{ fontSize: "9pt", color: "#64748b" }}>
                Établissement privé de soutien scolaire
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: "15pt",
                  fontWeight: "bold",
                  color: "#1e293b",
                  letterSpacing: "0.5px",
                  marginBottom: "4px",
                }}
              >
                REÇU DE PAIEMENT
              </div>
              <div style={{ fontSize: "10pt", fontWeight: "600", color: "#475569" }}>
                N° {payment.receiptNumber}
              </div>
              <div style={{ fontSize: "9pt", color: "#64748b", marginTop: "2px" }}>
                {new Date(payment.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </div>
          </div>

          {/* Parties */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              marginBottom: "18px",
              fontSize: "10pt",
            }}
          >
            <div
              style={{
                border: "1pt solid #e2e8f0",
                borderRadius: "4px",
                padding: "10px 12px",
              }}
            >
              <div
                style={{
                  fontSize: "8pt",
                  fontWeight: "700",
                  color: "#94a3b8",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "6px",
                }}
              >
                Reçu de
              </div>
              <div style={{ fontWeight: "700", color: "#0f172a" }}>
                {student?.firstName} {student?.lastName}
              </div>
              <div style={{ color: "#475569", fontSize: "9pt" }}>
                N° {student?.id}
              </div>
              {student?.phone && (
                <div style={{ color: "#475569", fontSize: "9pt" }}>{student.phone}</div>
              )}
            </div>

            <div
              style={{
                border: "1pt solid #e2e8f0",
                borderRadius: "4px",
                padding: "10px 12px",
              }}
            >
              <div
                style={{
                  fontSize: "8pt",
                  fontWeight: "700",
                  color: "#94a3b8",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "6px",
                }}
              >
                Objet
              </div>
              <div style={{ fontWeight: "700", color: "#0f172a" }}>{cls?.name || "—"}</div>
              {subject && (
                <div style={{ color: "#475569", fontSize: "9pt" }}>{subject.name}</div>
              )}
              <div style={{ color: "#475569", fontSize: "9pt" }}>
                Méthode :{" "}
                {payment.method === "cash" ? "Espèces" : "Virement bancaire"}
              </div>
            </div>
          </div>

          {/* Amount block */}
          <div
            style={{
              backgroundColor: "#f8fafc",
              border: "1pt solid #e2e8f0",
              borderRadius: "4px",
              padding: "14px 18px",
              marginBottom: "14px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ fontSize: "10pt", color: "#475569" }}>Montant encaissé</div>
            <div style={{ fontSize: "20pt", fontWeight: "800", color: "#0f172a" }}>
              {fmt(payment.amount)}
            </div>
          </div>

          {/* Running totals */}
          {enrollment && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "8px",
                marginBottom: "14px",
                fontSize: "9.5pt",
              }}
            >
              {[
                { label: "Montant total", value: fmt(enrollment.totalAmount), color: "#0f172a" },
                { label: "Total payé", value: fmt(enrollment.amountPaid), color: "#16a34a" },
                {
                  label: "Solde restant",
                  value: fmt(Math.max(0, enrollment.totalAmount - enrollment.amountPaid)),
                  color: enrollment.amountPaid >= enrollment.totalAmount ? "#16a34a" : "#dc2626",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    border: "1pt solid #e2e8f0",
                    borderRadius: "3px",
                    padding: "8px 10px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ color: "#94a3b8", fontSize: "8.5pt", marginBottom: "2px" }}>
                    {item.label}
                  </div>
                  <div style={{ fontWeight: "700", color: item.color }}>{item.value}</div>
                </div>
              ))}
            </div>
          )}

          {payment.note && (
            <div
              style={{
                border: "1pt solid #fde68a",
                borderRadius: "4px",
                backgroundColor: "#fefce8",
                padding: "8px 12px",
                marginBottom: "14px",
                fontSize: "9.5pt",
                color: "#713f12",
              }}
            >
              <strong>Note :</strong> {payment.note}
            </div>
          )}

          {/* Signature row */}
          <div
            style={{
              borderTop: "1pt solid #e2e8f0",
              paddingTop: "16px",
              marginTop: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              fontSize: "9pt",
              color: "#64748b",
            }}
          >
            <div>
              <div>{orgSettings.name}</div>
              <div style={{ color: "#94a3b8" }}>Merci de votre confiance.</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ width: "150px", borderBottom: "1pt solid #1e293b", marginBottom: "4px", paddingBottom: "24px" }} />
              <div>Cachet &amp; Signature</div>
            </div>
          </div>
        </div>

        {/* ── Action bar (no-print) ── */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 flex justify-end gap-3 no-print">
          <button
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Fermer
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Imprimer le reçu
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
